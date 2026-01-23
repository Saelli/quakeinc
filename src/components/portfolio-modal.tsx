'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import Image from 'next/image';

type Project = {
    id: string;
    title: string;
    type: string;
    highlights: string[];
    image: {
        imageUrl: string;
        description: string;
        imageHint: string;
    };
    details: string;
};

interface PortfolioModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export function PortfolioModal({ project, isOpen, onClose }: PortfolioModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
           <div className="aspect-video overflow-hidden rounded-lg mb-4">
                <Image
                    src={project.image.imageUrl}
                    alt={project.image.description}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover"
                    data-ai-hint={project.image.imageHint}
                />
            </div>
          <DialogTitle className="font-headline text-2xl">{project.title}</DialogTitle>
          <DialogDescription className="text-primary font-medium">{project.type}</DialogDescription>
        </DialogHeader>
        <div className="mt-4 text-muted-foreground">
            <p>{project.details}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
