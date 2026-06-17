/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  techStack: string[];
  bullets: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Achievement {
  title: string;
  metric: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  grade: string;
}
