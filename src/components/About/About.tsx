import React from 'react';
import classes from './About.module.css';


interface CustomCSSProperties extends React.CSSProperties {
    "--n"?: string;
};

const About: React.FC = (props) => {

    return (
        <>
            <p className={classes.slashes}>//</p>
            <section tabIndex={0} id='about' className={classes.about_section}>

                <div className={classes.content}>
                    <span className={classes.type}
                        style={{ "--n": "1500" } as CustomCSSProperties}
                        contentEditable={true}
                        suppressContentEditableWarning={true}
                        onCut={(e) => (e.preventDefault())}
                        onPaste={(e) => (e.preventDefault())}
                        onKeyDown={(e) => (e.preventDefault())}
                        onDragEnter={(e) => (e.preventDefault())}
                        onDragLeave={(e) => (e.preventDefault())}
                        onDragOver={(e) => (e.preventDefault())}
                        onDrop={(e) => (e.preventDefault())}
                    >
                        Hi there, I'm Shahar!{"\n"}
                        I'm a Full Stack Software Developer with a B.Sc. in Computer Science (GPA 93).{"\n"}
                        Since October 2024, I've been working as a Software Developer at the Israeli Ministry of Defense. Before that, I developed web and automation solutions at ABP Consultancy.{"\n"}
                        I build and maintain web applications, backend services, APIs, and cloud integrations, primarily with TypeScript, React, Node.js, NestJS, PostgreSQL, Elasticsearch, and AWS.{"\n"}
                        I'm passionate about AI-assisted software engineering. I work with Claude Code, Codex, AI agents, and MCP for planning, implementation, code review, and testing. I care about clean architecture, readable code, and reliable software.{"\n"}

                        Feel free to explore my projects, check out my{" "}
                        <a contentEditable={false} href='https://github.com/shahar-shemesh' rel="noreferrer" target='_blank'>GitHub</a>,{" "}
                        drop me a message via{" "}
                        <a contentEditable={false} href='mailto:me@shahar.cv'>me@shahar.cv</a>,{" "}
                        or connect on{" "}
                        <a contentEditable={false} href='https://linkedin.com/in/shaharshemesh' rel="noreferrer" target='_blank'>LinkedIn</a>.{"\n"}
                        Let’s connect, create, and maybe even collaborate!


                    </span>
                </div>
            </section>
        </>
    );
};


export default About;
