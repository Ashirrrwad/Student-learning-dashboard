"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '../components/layout/Sidebar';
import MobileNav from '../components/layout/MobileNav';
import DashboardTab from '../components/dashboard/DashboardTab';
import Loading from './loading';
import ErrorBoundaryView from './error';
import { Course } from '../types/course';
import { hasSupabaseCredentials, getSupabaseClient, resetSupabaseClientInstance } from '../lib/supabase';
import { Sparkles, Database, ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';

// Custom tab modules
import CoursesTab from '../components/dashboard/CoursesTab';
import AnalyticsTab from '../components/dashboard/AnalyticsTab';
import SettingsTab from '../components/dashboard/SettingsTab';

interface DashboardClientProps {
  initialCourses: Course[];
  initialDbStatus: 'connected' | 'keys_missing' | 'table_missing' | 'unknown_error';
  initialSandboxMode: boolean;
  initialErrorDetails: string;
}

const DEMO_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'Advanced React Patterns',
    progress: 84,
    icon_name: 'react-patterns',
    created_at: new Date().toISOString()
  },
  {
    id: 'course-2',
    title: 'Next.js Mastery',
    progress: 62,
    icon_name: 'nextjs-mastery',
    created_at: new Date().toISOString()
  },
  {
    id: 'course-3',
    title: 'TypeScript Fundamentals',
    progress: 95,
    icon_name: 'typescript-fundamentals',
    created_at: new Date().toISOString()
  },
  {
    id: 'course-4',
    title: 'Framer Motion Essentials',
    progress: 41,
    icon_name: 'framer-motion-essentials',
    created_at: new Date().toISOString()
  }
];

export default function DashboardClient({
  initialCourses,
  initialDbStatus,
  initialSandboxMode,
  initialErrorDetails
}: DashboardClientProps) {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorObj, setErrorObj] = useState<Error | null>(null);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [isSandboxMode, setIsSandboxMode] = useState<boolean>(initialSandboxMode);
  const [dbStatus, setDbStatus] = useState<'connected' | 'keys_missing' | 'table_missing' | 'unknown_error'>(initialDbStatus);
  const [dbErrorDetails, setDbErrorDetails] = useState<string>(initialErrorDetails);
  const [systemLog, setSystemLog] = useState<string>('System initialized.');
  const [showSetupBanner, setShowSetupBanner] = useState<boolean>(true);
  const [showSqlGuide, setShowSqlGuide] = useState<boolean>(false);
  const [copiedSql, setCopiedSql] = useState<boolean>(false);
  const [streakCount, setStreakCount] = useState<number>(12);
  const [user, setUser] = useState<{ email: string; name: string; avatar: string } | null>({
    email: 'ashirwads42@gmail.com',
    name: 'Ashirwad S.',
    avatar: 'ASH'
  });

  // Client-side Database Sync
  const syncDatabase = useCallback(async (forceReal = false) => {
    setLoading(true);
    setErrorObj(null);
    setSystemLog('Initiating sync with storage tier...');

    // Short artificial delay to show transitions smoothly
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!hasSupabaseCredentials()) {
      setSystemLog('ERR_SUPABASE_CREDENTIALS_MISSING: Credentials are offline (Sandbox Mode enabled).');
      setDbStatus('keys_missing');
      setIsSandboxMode(true);
      setCourses(DEMO_COURSES);
      setLoading(false);
      
      if (forceReal) {
        setErrorObj(new Error('Supabase credentials missing. VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are empty or undefined in your workspace environment variables. Setup is required to test real database connections.'));
      }
      return;
    }

    try {
      setSystemLog('Pinging Supabase tables...');
      const client = getSupabaseClient();
      const { data, error } = await client
        .from('courses')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        throw error;
      }

      setSystemLog(`Synchronized ${data?.length || 0} real courses from Supabase database schema!`);
      setCourses(data || DEMO_COURSES);
      setDbStatus('connected');
      setIsSandboxMode(false);
      setLoading(false);
    } catch (err: any) {
      console.error('Database query failure:', err);
      const isMissingTable = err.message && (
        err.message.includes('relation') || 
        err.message.includes('courses') || 
        err.message.includes('schema cache')
      );

      setDbErrorDetails(err.message || 'Error occurred querying courses table.');
      setSystemLog(`ERR_DATABASE_COMMUNICATION_FAULT: ${err.message || 'Query failed'}`);

      if (isMissingTable) {
        setDbStatus('table_missing');
      } else {
        setDbStatus('unknown_error');
      }

      setCourses(DEMO_COURSES);
      setIsSandboxMode(true);
      setLoading(false);

      if (forceReal) {
        setErrorObj(new Error(err.message || 'Database connection error has occurred. Verify your Supabase setup is live.'));
      }
    }
  }, []);

  // Sync details if credentials override in localStorage is dynamically loaded
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUrl = window.localStorage.getItem('VITE_SUPABASE_URL');
      const storedKey = window.localStorage.getItem('VITE_SUPABASE_ANON_KEY');
      if (storedUrl && storedKey) {
        syncDatabase();
      }
    }
  }, [syncDatabase]);

  // Handle dynamic additions
  const handleAddCourseToDB = async (newCourse: Course): Promise<boolean> => {
    if (!hasSupabaseCredentials()) {
      setSystemLog('Sandbox insert: Syllabus path added to browser memory layout.');
      setCourses(prev => [...prev, newCourse]);
      return true;
    }

    try {
      const client = getSupabaseClient();
      const { error } = await ((client.from('courses') as any)
        .insert([
          {
            title: newCourse.title,
            progress: newCourse.progress,
            icon_name: newCourse.icon_name
          }
        ]));

      if (error) throw error;
      
      setSystemLog(`Succeeded inserting "${newCourse.title}" successfully into Supabase!`);
      await syncDatabase();
      return true;
    } catch (err: any) {
      console.error('Insert course failure:', err);
      setSystemLog(`ERR_INSERTION_FAILURE: ${err.message || 'Pushed course failed.'}`);
      return false;
    }
  };

  // Handle dynamic deletions
  const handleDeleteCourseFromDB = async (id: string): Promise<boolean> => {
    if (id.startsWith('course-') || id.startsWith('course-temp-') || id.startsWith('course-sandbox-')) {
      setCourses(prev => prev.filter(c => c.id !== id));
      setSystemLog('Pruned path node from sandbox memory matrix.');
      return true;
    }

    if (!hasSupabaseCredentials()) {
      setCourses(prev => prev.filter(c => c.id !== id));
      return true;
    }

    try {
      const client = getSupabaseClient();
      const { error } = await client
        .from('courses')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setSystemLog(`Pruned node ${id} successfully from Supabase!`);
      await syncDatabase();
      return true;
    } catch (err: any) {
      console.error('Delete course failure:', err);
      setSystemLog(`ERR_DELETION_FAILURE: ${err.message || 'Unable to delete.'}`);
      setCourses(prev => prev.filter(c => c.id !== id));
      return true;
    }
  };

  // Handle dynamic progress updates
  const handleUpdateCourseProgress = async (id: string, progress: number): Promise<boolean> => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, progress } : c));

    if (id.startsWith('course-') || id.startsWith('course-temp-') || id.startsWith('course-sandbox-')) {
      setSystemLog('Sandbox progress update: syllabus progress updated in memory.');
      return true;
    }

    if (!hasSupabaseCredentials()) {
      return true;
    }

    try {
      const client = getSupabaseClient();
      const { error } = await ((client.from('courses') as any)
        .update({ progress })
        .eq('id', id));

      if (error) throw error;

      setSystemLog(`Updated course ${id} progress to ${progress}% in Supabase.`);
      return true;
    } catch (err: any) {
      console.error('Update course progress failure:', err);
      setSystemLog(`ERR_UPDATE_PROGRESS_FAILURE: ${err.message || 'Unable to update.'}`);
      return false;
    }
  };

  // Retry database button callback
  const handleRetry = () => {
    setIsSandboxMode(false);
    syncDatabase(true);
  };

  // Skip error layout and explore dashboard in demo sandbox mode
  const handleBypassToDemo = () => {
    setIsSandboxMode(true);
    setErrorObj(null);
    setCourses(DEMO_COURSES);
    setLoading(false);
  };

  // Force database connection failure for testing
  const handleTriggerError = () => {
    setErrorObj(new Error('Manual override: Induced database offline failure state. Tested Database Connection Failed boundary successfully.'));
  };

  const sqlSchemaScript = `-- Run this inside Supabase -> SQL Editor to create the requested schema:
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  progress INTEGER DEFAULT 0,
  icon_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Enable Read/Write access for all (perfect for local prototyping)
CREATE POLICY "Allow public read" ON courses FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON courses FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON courses FOR UPDATE USING (true);
CREATE POLICY "Allow public delete" ON courses FOR DELETE USING (true);

-- Insert requested courses milestones:
INSERT INTO courses (title, progress, icon_name) VALUES
('Advanced React Patterns', 84, 'Sparkles'),
('Next.js Mastery', 62, 'Layers'),
('TypeScript Fundamentals', 95, 'Terminal'),
('Framer Motion Essentials', 41, 'Zap');`;

  const handleCopySql = () => {
    navigator.clipboard.writeText(sqlSchemaScript);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const handleCredentialsConfigSync = () => {
    resetSupabaseClientInstance();
    syncDatabase();
  };

  if (loading) {
    return <Loading />;
  }

  if (errorObj) {
    return (
      <ErrorBoundaryView 
        error={errorObj} 
        reset={handleRetry} 
        onForceDemoMode={handleBypassToDemo} 
      />
    );
  }

  return (
    <div className="flex bg-[#09090B] min-h-screen text-zinc-100 flex-col md:flex-row font-sans">
      
      {/* 1. Left Persistent Sidebar Layout on Desktop and Tablet */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user}
        onSignOut={() => {
          setUser(null);
          setSystemLog('Scholar session signed out safely.');
        }}
      />

      {/* 2. Primary Layout Container View */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Setup Banner Notice */}
        {showSetupBanner && dbStatus !== 'connected' && activeTab === 'dashboard' && (
          <div className="bg-gradient-to-r from-purple-950/40 via-[#111111] to-indigo-950/40 border-b border-purple-500/20 px-6 py-3 flex flex-col gap-3 transition-all relative z-50">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2.5">
                <Database className="w-4 h-4 text-purple-400 shrink-0" />
                <span className="text-xs font-sans text-zinc-300">
                  {dbStatus === 'keys_missing' ? (
                    <span><b>Sandbox Mode Active:</b> Supabase credentials are offline. Simulated syllabus stats loaded successfully.</span>
                  ) : (
                    <span><b>Database Schema Required:</b> Connected successfully, but table <code>courses</code> was not found in your Supabase schema.</span>
                  )}
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowSqlGuide(!showSqlGuide)}
                  className="px-2.5 py-1 text-[11px] font-semibold text-purple-300 hover:text-white bg-purple-500/10 hover:bg-purple-500/20 rounded-md transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>{showSqlGuide ? 'Hide Instructions' : 'View SQL Setup Guide'}</span>
                  {showSqlGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
                <button 
                  onClick={() => setShowSetupBanner(false)}
                  className="text-zinc-500 hover:text-white text-xs px-1 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* SQL Guide */}
            {showSqlGuide && (
              <div className="bg-black/80 border border-white/5 p-4 rounded-xl mt-1 text-xs text-zinc-400 max-w-4xl space-y-3 font-sans">
                <p>Follow these quick lines to sync real database entries to your dashboard:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="font-semibold text-zinc-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      Step-by-Step Guide:
                    </p>
                    <ol className="list-decimal list-inside space-y-1.5 text-zinc-500 text-[11px]">
                      <li>Open your <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 text-xs underline font-medium font-sans">Supabase Dashboard</a> and choose your database.</li>
                      <li>Click on <b>SQL Editor</b> in the left sidebar menu.</li>
                      <li>Click <b>New Query</b>.</li>
                      <li>Copy the SQL script snippet on the right.</li>
                      <li>Paste it into the editor box, click <b>Run</b>.</li>
                      <li>Click <b>Resync Database</b> above to instantly load your real database stats!</li>
                    </ol>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                      <span>SQL SCHEMAS AND DATA</span>
                      <button
                        onClick={handleCopySql}
                        className="cursor-pointer flex items-center gap-1 text-purple-400 hover:text-purple-300 px-1.5 py-0.5 rounded transition-all"
                      >
                        {copiedSql ? <Check className="w-3 h-3 text-emerald-400" /> : <Check className="w-3 h-3" />}
                        <span>{copiedSql ? 'Copied script!' : 'Copy SQL'}</span>
                      </button>
                    </div>
                    <pre className="p-2.5 bg-[#18181b]/90 rounded-lg border border-white/5 font-mono text-[10px] text-zinc-300 overflow-x-auto max-h-36 select-all scrollbar-thin">
                      {sqlSchemaScript}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Router View Switches */}
        {activeTab === 'dashboard' && (
          <DashboardTab 
            courses={courses}
            isLoading={loading}
            userName={user?.name || "Ashirwad S."}
            streakDays={streakCount}
            onRefresh={() => syncDatabase(true)}
            onTriggerError={handleTriggerError}
          />
        )}

        {activeTab === 'courses' && (
          <CoursesTab 
            courses={courses}
            setCourses={setCourses}
            isSandboxMode={isSandboxMode}
            onAddCourse={handleAddCourseToDB}
            onDeleteCourse={handleDeleteCourseFromDB}
            onUpdateCourseProgress={handleUpdateCourseProgress}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsTab 
            courses={courses}
            systemLog={systemLog}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsTab 
            user={user || { email: '', name: '', avatar: '' }}
            setUser={setUser}
            streakCount={streakCount}
            setStreakCount={setStreakCount}
            onRefreshDatabase={handleCredentialsConfigSync}
          />
        )}

      </div>

      {/* 3. Bottom Tabs navigation bar layout active on small devices (<768px) */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
