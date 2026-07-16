'use server';

import { db } from '@/lib/db';
import { getCurrentUser } from './auth';
import { PortfolioData } from '@/lib/store';

export async function getPortfolioAction() {
  const user = await getCurrentUser();
  if (!user || !user.portfolio) {
    return { success: false, error: 'Unauthorized' };
  }

  try {
    const portfolio = await db.portfolio.findUnique({
      where: { id: user.portfolio.id },
      include: {
        personal: true,
        socialLinks: true,
        education: true,
        experience: true,
        projects: true,
        skills: true,
        certificates: true,
        achievements: true,
        themeSettings: true,
        seoSettings: true,
      },
    });

    if (!portfolio) {
      return { success: false, error: 'Portfolio not found' };
    }

    return { success: true, data: portfolio as unknown as PortfolioData };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to fetch portfolio' };
  }
}

export async function savePortfolioAction(data: PortfolioData) {
  const user = await getCurrentUser();
  if (!user || !user.portfolio || user.portfolio.id !== data.id) {
    return { success: false, error: 'Unauthorized' };
  }

  const portfolioId = data.id;

  try {
    // Run everything in a transaction to ensure atomic updates
    await db.$transaction(async (tx) => {
      // 1. Update main portfolio settings
      await tx.portfolio.update({
        where: { id: portfolioId },
        data: {
          published: data.published,
          visibility: data.visibility,
        },
      });

      // 2. Update 1-to-1 Relations
      if (data.personal) {
        await tx.personal.upsert({
          where: { portfolioId },
          update: {
            name: data.personal.name,
            title: data.personal.title,
            bio: data.personal.bio,
            about: data.personal.about,
            email: data.personal.email,
            phone: data.personal.phone,
            location: data.personal.location,
            profileImage: data.personal.profileImage,
            bannerImage: data.personal.bannerImage,
            resume: data.personal.resume,
            availability: data.personal.availability,
          },
          create: {
            portfolioId,
            name: data.personal.name,
            title: data.personal.title,
            bio: data.personal.bio,
            about: data.personal.about,
            email: data.personal.email,
            phone: data.personal.phone,
            location: data.personal.location,
            profileImage: data.personal.profileImage,
            bannerImage: data.personal.bannerImage,
            resume: data.personal.resume,
            availability: data.personal.availability,
          },
        });
      }

      if (data.socialLinks) {
        await tx.socialLinks.upsert({
          where: { portfolioId },
          update: {
            github: data.socialLinks.github,
            linkedin: data.socialLinks.linkedin,
            twitter: data.socialLinks.twitter,
            instagram: data.socialLinks.instagram,
            youtube: data.socialLinks.youtube,
            leetcode: data.socialLinks.leetcode,
            codechef: data.socialLinks.codechef,
            codeforces: data.socialLinks.codeforces,
            medium: data.socialLinks.medium,
            portfolioUrl: data.socialLinks.portfolioUrl,
          },
          create: {
            portfolioId,
            github: data.socialLinks.github,
            linkedin: data.socialLinks.linkedin,
            twitter: data.socialLinks.twitter,
            instagram: data.socialLinks.instagram,
            youtube: data.socialLinks.youtube,
            leetcode: data.socialLinks.leetcode,
            codechef: data.socialLinks.codechef,
            codeforces: data.socialLinks.codeforces,
            medium: data.socialLinks.medium,
            portfolioUrl: data.socialLinks.portfolioUrl,
          },
        });
      }

      if (data.themeSettings) {
        await tx.themeSettings.upsert({
          where: { portfolioId },
          update: {
            themeName: data.themeSettings.themeName,
            primaryColor: data.themeSettings.primaryColor,
            secondaryColor: data.themeSettings.secondaryColor,
            font: data.themeSettings.font,
            radius: data.themeSettings.radius,
            animations: data.themeSettings.animations,
          },
          create: {
            portfolioId,
            themeName: data.themeSettings.themeName,
            primaryColor: data.themeSettings.primaryColor,
            secondaryColor: data.themeSettings.secondaryColor,
            font: data.themeSettings.font,
            radius: data.themeSettings.radius,
            animations: data.themeSettings.animations,
          },
        });
      }

      if (data.seoSettings) {
        await tx.sEOSettings.upsert({
          where: { portfolioId },
          update: {
            title: data.seoSettings.title,
            description: data.seoSettings.description,
            keywords: data.seoSettings.keywords,
            ogImage: data.seoSettings.ogImage,
            slug: data.seoSettings.slug,
            visibility: data.seoSettings.visibility,
          },
          create: {
            portfolioId,
            title: data.seoSettings.title,
            description: data.seoSettings.description,
            keywords: data.seoSettings.keywords,
            ogImage: data.seoSettings.ogImage,
            slug: data.seoSettings.slug,
            visibility: data.seoSettings.visibility,
          },
        });
      }

      // 3. Update 1-to-many lists (Clear old records & insert incoming draft list)
      // Education
      await tx.education.deleteMany({ where: { portfolioId } });
      if (data.education && data.education.length > 0) {
        await tx.education.createMany({
          data: data.education.map((edu) => ({
            portfolioId,
            college: edu.college,
            degree: edu.degree,
            branch: edu.branch,
            cgpa: edu.cgpa,
            startDate: edu.startDate,
            endDate: edu.endDate || "",
            description: edu.description || "",
          })),
        });
      }

      // Experience
      await tx.experience.deleteMany({ where: { portfolioId } });
      if (data.experience && data.experience.length > 0) {
        await tx.experience.createMany({
          data: data.experience.map((exp) => ({
            portfolioId,
            company: exp.company,
            role: exp.role,
            employmentType: exp.employmentType,
            description: exp.description || "",
            startDate: exp.startDate,
            endDate: exp.endDate || "",
            logo: exp.logo || "",
          })),
        });
      }

      // Projects
      await tx.project.deleteMany({ where: { portfolioId } });
      if (data.projects && data.projects.length > 0) {
        await tx.project.createMany({
          data: data.projects.map((proj) => ({
            portfolioId,
            title: proj.title,
            description: proj.description,
            github: proj.github || "",
            liveDemo: proj.liveDemo || "",
            images: proj.images || [],
            technologies: proj.technologies || [],
            category: proj.category || "",
            featured: proj.featured || false,
          })),
        });
      }

      // Skills
      await tx.skill.deleteMany({ where: { portfolioId } });
      if (data.skills && data.skills.length > 0) {
        await tx.skill.createMany({
          data: data.skills.map((sk) => ({
            portfolioId,
            category: sk.category,
            name: sk.name,
            level: Number(sk.level) || 80,
          })),
        });
      }

      // Certificates
      await tx.certificate.deleteMany({ where: { portfolioId } });
      if (data.certificates && data.certificates.length > 0) {
        await tx.certificate.createMany({
          data: data.certificates.map((cert) => ({
            portfolioId,
            title: cert.title,
            issuer: cert.issuer,
            credential: cert.credential || "",
            image: cert.image || "",
            verificationLink: cert.verificationLink || "",
          })),
        });
      }

      // Achievements
      await tx.achievement.deleteMany({ where: { portfolioId } });
      if (data.achievements && data.achievements.length > 0) {
        await tx.achievement.createMany({
          data: data.achievements.map((ach) => ({
            portfolioId,
            title: ach.title,
            description: ach.description || "",
            organization: ach.organization || "",
            date: ach.date || "",
          })),
        });
      }
    }, {
      timeout: 20000,
      maxWait: 5000,
    });

    return { success: true };
  } catch (error: any) {
    console.error('Save portfolio transaction error:', error);
    return { success: false, error: error.message || 'Failed to save portfolio data' };
  }
}
