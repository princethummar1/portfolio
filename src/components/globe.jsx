import IconCloud from "./ui/icon-cloud";

const slugs = [
  "java",
  "python",
  "javascript",
  "html5",
  "css3",
  "react",
  "tailwindcss",
  "bootstrap",
  "shadcnui",
  "nodedotjs",
  "express",
  "django",
  "flask",
  "dotnet",
  "pandas",
  "scikitlearn",
  "mongodb",
  "mysql",
  "postgresql",
  "docker",
  "git",
  "github",
  "visualstudiocode",
  "vercel",
  "npm",
  "hoppscotch",
  "blender",
  "canva",
];

function IconCloudDemo() {
  return (
    <div className="relative flex items-center justify-center max-w-lg px-20 pt-8 pb-20 overflow-hidden bg-transparent rounded-lg size-full">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}

export default IconCloudDemo;
