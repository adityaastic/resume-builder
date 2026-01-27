import Head from 'next/head';
import { useState } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import {
  Rocket,
  Sparkles,
  Shield,
  Zap,
  Palette,
  Download,
  Eye,
  Users,
  Award,
  CheckCircle,
  Star,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import HomeLayout from '@/modules/home/HomeLayout';

function HomePage() {
  return (
    <div>
      <Head>
        <title>ResumeCraft | Build Professional Resumes Effortlessly</title>
        <meta
          name="description"
          content="AI-powered resume builder that creates stunning, ATS-friendly resumes in minutes. Free and privacy-focused."
        />
        <meta
          name="keywords"
          content="resume builder, CV maker, professional resumes, ATS friendly, free resume builder"
        />
        <link rel="icon" type="image/png" href="/icons/resume-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <HomeLayout />
    </div>
  );
}

export default HomePage;
