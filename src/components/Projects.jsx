import { archiveProjects, featuredProjects } from "../data/projects";
import { ReleaseMeta } from "../ui/ReleaseMeta";
import { archEnv } from "../experience/archEnv";
import { getProjectCluster } from "../experience/archTopology";

const Projects = () => {
  return (
    <section
      id="projects"
      data-release-chapter="v4.0"
      className="release-chapter section-pad border-t border-line"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div data-reveal>
              <ReleaseMeta
                version="v4.0"
                title="Systems"
                note="Complex products, scalable architecture, ownership"
              />
            </div>
            <h2 data-reveal className="mt-6 font-display text-4xl font-bold md:text-6xl">
              Product systems
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm text-mute lg:col-span-4 lg:col-start-9 lg:self-end"
          >
            By this point the work was no longer a single app at a time. It was
            product ecosystems, admin panels, realtime flows, operational tooling,
            and architecture decisions that had to scale beyond one screen.
          </p>
        </div>

        <div data-changelog-list className="mt-16">
          {featuredProjects.map((project, index) => {
            const odd = index % 2 === 1;
            const cluster = getProjectCluster(project);
            return (
              <article
                key={project.id}
                data-changelog-item
                data-arch-cluster={cluster || undefined}
                onMouseEnter={() => archEnv.setHighlight(cluster)}
                onMouseLeave={() => archEnv.setHighlight(null)}
                className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8"
              >
                <div className="font-mono text-sm text-volt md:col-span-2">
                  <span className="block text-mute">
                    E{String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.14em]">
                    Feature
                  </span>
                </div>
                <div
                  className={
                    odd
                      ? "md:col-span-5 md:col-start-3"
                      : "md:col-span-6 md:col-start-3"
                  }
                >
                  <h3 className="font-display text-2xl text-paper md:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-mute">{project.description}</p>
                </div>
                <div
                  className={
                    odd
                      ? "md:col-span-4 md:col-start-9"
                      : "md:col-span-3 md:col-start-10"
                  }
                >
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                    Stack
                  </p>
                  <ul className="space-y-1 font-mono text-xs uppercase tracking-[0.12em] text-mute">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-20">
          <div data-reveal>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-mute">
              Earlier builds
            </h3>
            <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              Earlier experiments that fed the later system design work
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {archiveProjects.map((project) => {
              const cluster = getProjectCluster(project);
              return (
                <li
                  key={project.id}
                  data-changelog-item
                  data-arch-cluster={cluster || undefined}
                  onMouseEnter={() => archEnv.setHighlight(cluster)}
                  onMouseLeave={() => archEnv.setHighlight(null)}
                  className="border-t border-line/50 pt-6"
                >
                  <h4 className="font-display text-xl text-paper">
                    {project.title}
                  </h4>
                  <p className="mt-3 line-clamp-3 text-sm text-mute">
                    {project.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;
