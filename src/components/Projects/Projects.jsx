// src/components/Projects/Projects.jsx

import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import projectsData from '../../data/projectsData';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  return (
    <div className="projects-section">
      <h2>My Projects</h2>

      {/* Optional: Filter */}
      <div className="filter-buttons">
        <button onClick={() => setFilter('All')}>All</button>
        <button onClick={() => setFilter('Web')}>Web</button>
        <button onClick={() => setFilter('App')}>App</button>
      </div>

      <div className="project-list">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
