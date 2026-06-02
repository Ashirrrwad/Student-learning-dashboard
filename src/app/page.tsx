import React from 'react';
import { getSupabaseServerClient } from '../lib/supabaseServer';
import DashboardClient from './DashboardClient';
import { Course } from '../types/course';

export const dynamic = 'force-dynamic';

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

export default async function HomeRoute() {
  let initialCourses = DEMO_COURSES;
  let initialDbStatus: 'connected' | 'keys_missing' | 'table_missing' | 'unknown_error' = 'keys_missing';
  let initialSandboxMode = true;
  let initialErrorDetails = '';

  const client = getSupabaseServerClient();

  if (client) {
    try {
      const { data, error } = await client
        .from('courses')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        throw error;
      }

      if (data && data.length > 0) {
        initialCourses = data;
      }
      initialDbStatus = 'connected';
      initialSandboxMode = false;
    } catch (err: any) {
      console.error('Supabase Server fetch failure:', err);
      const isMissingTable = err.message && (
        err.message.includes('relation') || 
        err.message.includes('courses') || 
        err.message.includes('schema cache')
      );
      
      initialErrorDetails = err.message || 'Server failed to query Supabase database.';
      initialDbStatus = isMissingTable ? 'table_missing' : 'unknown_error';
      initialSandboxMode = true;
    }
  }

  return (
    <DashboardClient 
      initialCourses={initialCourses}
      initialDbStatus={initialDbStatus}
      initialSandboxMode={initialSandboxMode}
      initialErrorDetails={initialErrorDetails}
    />
  );
}
