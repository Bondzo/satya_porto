import { ExternalLink, Github, Star } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

const ProjectCard = ({ 
  title, 
  description, 
  image, 
  technologies, 
  githubUrl, 
  liveUrl, 
  featured = false 
}: ProjectCardProps) => {
  return (
    <div className={`card-gatcha p-6 group ${featured ? 'ring-2 ring-primary/30' : ''}`}>
      {featured && (
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-4 h-4 text-primary fill-current" />
          <span className="text-sm text-primary font-medium">Featured Project</span>
        </div>
      )}
      
      {/* Project Image */}
      <div className="relative overflow-hidden rounded-lg mb-4 aspect-video bg-muted/20">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Overlay buttons */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {githubUrl && (
            <button className="p-3 bg-background/90 rounded-full hover:scale-110 transition-transform duration-200">
              <Github className="w-5 h-5" />
            </button>
          )}
          {liveUrl && (
            <button className="p-3 bg-primary text-primary-foreground rounded-full hover:scale-110 transition-transform duration-200">
              <ExternalLink className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
      
      {/* Project Info */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
        
        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span 
              key={index}
              className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;