import { create } from 'zustand';

export interface Personal {
  name: string;
  title: string;
  bio: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  profileImage: string;
  bannerImage: string;
  resume: string;
  availability: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  youtube: string;
  leetcode: string;
  codechef: string;
  codeforces: string;
  medium: string;
  portfolioUrl: string;
}

export interface Education {
  id: string;
  college: string;
  degree: string;
  branch: string;
  cgpa: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  description: string;
  startDate: string;
  endDate: string;
  logo: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  github: string;
  liveDemo: string;
  images: string[];
  technologies: string[];
  category: string;
  featured: boolean;
}

export interface Skill {
  id: string;
  category: string;
  name: string;
  level: number;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  credential: string;
  image: string;
  verificationLink: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  organization: string;
  date: string;
}

export interface ThemeSettings {
  themeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: string;
  radius: string;
  animations: boolean;
}

export interface SEOSettings {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  slug: string;
  visibility: boolean;
}

export interface PortfolioData {
  id: string;
  username: string;
  published: boolean;
  visibility: string;
  personal: Personal;
  socialLinks: SocialLinks;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  certificates: Certificate[];
  achievements: Achievement[];
  themeSettings: ThemeSettings;
  seoSettings: SEOSettings;
}

export interface PortfolioState {
  portfolioData: PortfolioData | null;
  isSaving: boolean;
  isDirty: boolean;
  setPortfolioData: (data: PortfolioData) => void;
  updatePersonal: (data: Partial<Personal>) => void;
  updateSocialLinks: (data: Partial<SocialLinks>) => void;
  
  // Education Actions
  addEducation: (item: Omit<Education, 'id'>) => void;
  updateEducation: (id: string, item: Partial<Education>) => void;
  deleteEducation: (id: string) => void;
  
  // Experience Actions
  addExperience: (item: Omit<Experience, 'id'>) => void;
  updateExperience: (id: string, item: Partial<Experience>) => void;
  deleteExperience: (id: string) => void;
  
  // Project Actions
  addProject: (item: Omit<Project, 'id'>) => void;
  updateProject: (id: string, item: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  // Skill Actions
  addSkill: (item: Omit<Skill, 'id'>) => void;
  updateSkill: (id: string, item: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
  
  // Certificate Actions
  addCertificate: (item: Omit<Certificate, 'id'>) => void;
  updateCertificate: (id: string, item: Partial<Certificate>) => void;
  deleteCertificate: (id: string) => void;
  
  // Achievement Actions
  addAchievement: (item: Omit<Achievement, 'id'>) => void;
  updateAchievement: (id: string, item: Partial<Achievement>) => void;
  deleteAchievement: (id: string) => void;
  
  // Settings Actions
  updateThemeSettings: (data: Partial<ThemeSettings>) => void;
  updateSEOSettings: (data: Partial<SEOSettings>) => void;
  updatePublishSettings: (published: boolean, visibility: string) => void;
  
  setSavingStatus: (isSaving: boolean) => void;
  clearDirtyFlag: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolioData: null,
  isSaving: false,
  isDirty: false,
  
  setPortfolioData: (data) => set({ portfolioData: data, isDirty: false }),
  
  updatePersonal: (data) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          personal: { ...state.portfolioData.personal, ...data },
        },
      };
    }),
    
  updateSocialLinks: (data) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          socialLinks: { ...state.portfolioData.socialLinks, ...data },
        },
      };
    }),
    
  addEducation: (item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      const newEdu = { ...item, id: crypto.randomUUID() };
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          education: [...state.portfolioData.education, newEdu],
        },
      };
    }),
    
  updateEducation: (id, item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          education: state.portfolioData.education.map((edu) =>
            edu.id === id ? { ...edu, ...item } : edu
          ),
        },
      };
    }),
    
  deleteEducation: (id) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          education: state.portfolioData.education.filter((edu) => edu.id !== id),
        },
      };
    }),
    
  addExperience: (item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      const newExp = { ...item, id: crypto.randomUUID() };
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          experience: [...state.portfolioData.experience, newExp],
        },
      };
    }),
    
  updateExperience: (id, item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          experience: state.portfolioData.experience.map((exp) =>
            exp.id === id ? { ...exp, ...item } : exp
          ),
        },
      };
    }),
    
  deleteExperience: (id) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          experience: state.portfolioData.experience.filter((exp) => exp.id !== id),
        },
      };
    }),
    
  addProject: (item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      const newProject = { ...item, id: crypto.randomUUID() };
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          projects: [...state.portfolioData.projects, newProject],
        },
      };
    }),
    
  updateProject: (id, item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          projects: state.portfolioData.projects.map((proj) =>
            proj.id === id ? { ...proj, ...item } : proj
          ),
        },
      };
    }),
    
  deleteProject: (id) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          projects: state.portfolioData.projects.filter((proj) => proj.id !== id),
        },
      };
    }),
    
  addSkill: (item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      const newSkill = { ...item, id: crypto.randomUUID() };
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          skills: [...state.portfolioData.skills, newSkill],
        },
      };
    }),
    
  updateSkill: (id, item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          skills: state.portfolioData.skills.map((sk) =>
            sk.id === id ? { ...sk, ...item } : sk
          ),
        },
      };
    }),
    
  deleteSkill: (id) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          skills: state.portfolioData.skills.filter((sk) => sk.id !== id),
        },
      };
    }),
    
  addCertificate: (item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      const newCert = { ...item, id: crypto.randomUUID() };
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          certificates: [...state.portfolioData.certificates, newCert],
        },
      };
    }),
    
  updateCertificate: (id, item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          certificates: state.portfolioData.certificates.map((cert) =>
            cert.id === id ? { ...cert, ...item } : cert
          ),
        },
      };
    }),
    
  deleteCertificate: (id) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          certificates: state.portfolioData.certificates.filter((cert) => cert.id !== id),
        },
      };
    }),
    
  addAchievement: (item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      const newAch = { ...item, id: crypto.randomUUID() };
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          achievements: [...state.portfolioData.achievements, newAch],
        },
      };
    }),
    
  updateAchievement: (id, item) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          achievements: state.portfolioData.achievements.map((ach) =>
            ach.id === id ? { ...ach, ...item } : ach
          ),
        },
      };
    }),
    
  deleteAchievement: (id) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          achievements: state.portfolioData.achievements.filter((ach) => ach.id !== id),
        },
      };
    }),
    
  updateThemeSettings: (data) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          themeSettings: { ...state.portfolioData.themeSettings, ...data },
        },
      };
    }),
    
  updateSEOSettings: (data) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          seoSettings: { ...state.portfolioData.seoSettings, ...data },
        },
      };
    }),
    
  updatePublishSettings: (published, visibility) =>
    set((state) => {
      if (!state.portfolioData) return {};
      return {
        isDirty: true,
        portfolioData: {
          ...state.portfolioData,
          published,
          visibility,
        },
      };
    }),
    
  setSavingStatus: (isSaving) => set({ isSaving }),
  clearDirtyFlag: () => set({ isDirty: false }),
}));
