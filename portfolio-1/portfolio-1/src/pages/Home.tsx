import React from 'react';
import ProjectCard from '../components/ProjectCard';

const Home: React.FC = () => {
    const featuredProjects = [
        {
            title: 'Project One',
            description: 'Description of Project One',
            link: '#'
        },
        {
            title: 'Project Two',
            description: 'Description of Project Two',
            link: '#'
        },
        {
            title: 'Project Three',
            description: 'Description of Project Three',
            link: '#'
        }
    ];

    return (
        <div className="home">
            <h1>Welcome to My Portfolio</h1>
            <h2>Featured Projects</h2>
            <div className="project-list">
                {featuredProjects.map((project, index) => (
                    <ProjectCard 
                        key={index} 
                        title={project.title} 
                        description={project.description} 
                        link={project.link} 
                    />
                ))}
            </div>
        </div>
    );
};

export default Home;