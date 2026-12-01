import { DrizzlePostRepository } from './drizzle-post-repository';
import { PostRepository } from './post-repository.interface';

export const postRepository: PostRepository = new DrizzlePostRepository();
