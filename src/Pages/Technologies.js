import React from "react";
import { techStackDetails } from "../Details";

function Technologies() {
  const {
    html,
    css,
    js,
    react,
    redux,
    tailwind,
    bootstrap,
    nodejs,
    expressjs,
    sass,
    vscode,
    git,
    github,
    npm,
    postman,
    figma,
  } = techStackDetails;
  return (
    <main className="container mx-auto max-width pt-10 pb-20 ">
      <section>
        <h1 className="text-2xl text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Tech Stack
        </h1>
        <p className="text-content py-2 lg:max-w-3xl">
          Technologies I've been working with recently
        </p>
      </section>
      <section className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 items-center gap-10 pt-6">
  <div className="image-container">
    <img src={html} title="HTML" alt="HTML" />
  </div>
  <div className="image-container">
    <img src={css} title="CSS" alt="CSS" />
  </div>
  <div className="image-container">
    <img src={js} title="JavaScript" alt="JavaScript" />
  </div>
  <div className="image-container">
    <img src={react} title="React" alt="React" />
  </div>
  <div className="image-container">
    <img src={nodejs} title="Node.js" alt="Node.js" />
  </div>
  <div className="image-container">
    <img src={expressjs} title="Express.js" alt="Express.js" />
  </div>
  <div className="image-container">
    <img src={tailwind} title="Tailwind CSS" alt="Tailwind CSS" />
  </div>
  <div className="image-container">
    <img src={bootstrap} title="Bootstrap" alt="Bootstrap" />
  </div>
</section>

      <section>
        <h1 className="text-2xl pt-10 text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Tools
        </h1>
      </section>
      <section className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 items-center gap-10 pt-6">
  <div className="image-container">
    <img src={vscode} title="Visual Studio Code" alt="" />
  </div>
  <div className="image-container">
    <img src={git} title="Git" alt="Git" />
  </div>
  <div className="image-container">
    <img src={github} title="Github" alt="Github" />
  </div>
  <div className="image-container">
    <img src={figma} title="Figma" alt="Figma" />
  </div>
  <div className="image-container">
    <img src={npm} title="NPM" alt="NPM" />
  </div>
</section>

    </main>
  );
}

export default Technologies;
