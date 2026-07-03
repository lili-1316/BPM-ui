import {
  LayoutDashboard,
  Users,
  FileText,
  GraduationCap,
  BadgeDollarSign,
  ShieldCheck,
  Building2,
  BarChart3,
  Settings,
} from 'lucide-react';

export const roleMenus = {

  admin: [
    {
      title: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
    },

    {
      title: 'Students',
      path: '/students',
      icon: Users,
    },

    {
      title: 'Applications',
      path: '/applications',
      icon: FileText,
    },

    {
      title: 'Counsellors',
      path: '/counsellors',
      icon: GraduationCap,
    },

    {
      title: 'Finance',
      path: '/finance',
      icon: BadgeDollarSign,
    },

    {
      title: 'Visa Team',
      path: '/visa',
      icon: ShieldCheck,
    },

    {
      title: 'Universities',
      path: '/universities',
      icon: Building2,
    },

    {
      title: 'Reports',
      path: '/reports',
      icon: BarChart3,
    },

    {
      title: 'Settings',
      path: '/settings',
      icon: Settings,
    },
  ],

  counsellor: [

  {
    title: 'Dashboard',
    path: '/counsellor-dashboard',
    icon: LayoutDashboard,
  },

  {
    title: 'My Students',
    path: '/counsellor/students',
    icon: Users,
  },

  {
    title: 'Applications',
    path: '/counsellor/applications',
    icon: FileText,
  },

  {
    title: 'Universities',
    path: '/counsellor/universities',
    icon: Building2,
  },

  {
    title: 'Reports',
    path: '/counsellor/reports',
    icon: BarChart3,
  },
],

  reception: [

    {
      title: 'Dashboard',
      path: '/reception',
      icon: LayoutDashboard,
    },

    {
      title: 'Walk-ins',
      path: '/walkins',
      icon: Users,
    },

    {
      title: 'Leads',
      path: '/leads',
      icon: FileText,
    },
  ],
};