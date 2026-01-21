// This file exports TypeScript types and interfaces used throughout the application for type safety.

export interface Project {
    id: string;
    title: string;
    description: string;
    links: {
        demo: string;
        repository: string;
    };
}

export interface HeaderProps {
    title: string;
}

export interface FooterProps {
    year: number;
}

export interface HomeProps {
    featuredProjects: Project[];
}

export interface ProjectProps {
    project: Project;
}