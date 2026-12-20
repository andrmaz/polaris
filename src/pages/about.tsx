import * as React from 'react'
import Layout from "../components/layout";
import Seo from "../components/seo";
import {
    aboutClosing,
    aboutLead,
    aboutParagraph,
    projectDescription,
    projectIntro,
    projectItem,
    projectLink,
    projectList,
    projectName,
    projectSection
} from "../styles/layout.css";

const projects = [
    {
        name: 'Concierge',
        repo: 'concierge',
        description: 'A financial assistant prototype with evaluations, tracing, and personal data masking'
    },
    {
        name: 'Software Factory',
        repo: 'software-factory',
        description: 'A Mastra Factory setup that uses coding agents to turn issues into reviewed pull requests'
    },
    {
        name: 'Cortex',
        repo: 'cortex',
        description: 'Organizational knowledge retrieval for AI tools'
    },
    {
        name: 'Blend',
        repo: 'blend',
        description: 'An AI-assisted workspace for team scheduling, form routing, and workflows'
    },
    {
        name: 'Swarm',
        repo: 'swarm',
        description: 'A multi-agent orchestrator for issue management'
    },
    {
        name: 'Kaizen',
        repo: 'kaizen',
        description: 'A TypeScript utilities library for AI applications'
    }
]

const AboutPage = () => {
    return (
        <Layout pageTitle="About Me">
            <p className={aboutLead}>
                Hi, I'm Andrea, a TypeScript developer interested in building useful software at the
                intersection of AI tooling and everyday product experiences. I work on tools that
                help AI applications use relevant knowledge and coordinate multi-agent workflows,
                as well as TypeScript libraries that make those applications easier to build.
            </p>
            <p className={aboutParagraph}>
                I also enjoy creating product apps for practical needs, including personal finance,
                training monitoring, and team scheduling. I work mainly with TypeScript and
                JavaScript, and build for web and mobile with React and React Native. I'm currently
                practicing with Expo and learning Rust and Mastra.
            </p>
            <section className={projectSection} aria-label="Public projects">
                <p className={projectIntro}>
                    Open source is how I share what I'm building and learning. Here are some of my
                    recent projects on GitHub:
                </p>
                <ul className={projectList}>
                    {projects.map(({name, repo, description}) => (
                        <li key={repo} className={projectItem}>
                            <a className={projectLink} href={`https://github.com/andrmaz/${repo}`}>
                                <span className={projectName}>{name}</span>
                                <span className={projectDescription}>{description}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
            <p className={aboutClosing}>
                I'm drawn to thoughtful, practical software and the people building it.
            </p>
        </Layout>
    )
}

export const Head = () => <Seo title="About Me"/>

export default AboutPage