export type Character = {
  id: string;
  name: string;
  gender: '♂' | '♀';
  age: number;
  height: number;
  birth: string;
  job: string;
  mbti: string;
  enneagram: string;
  appearance: string;
  personality: string;
  speech: string;
  specialty: string;
  attack: string;
  secret: string[];
  nsfw: {
    fetish: string;
    action?: string;
  };
  room: string;
};

export type Zombie = {
  type: string;
  description: string;
  features: string[];
  weakness: string;
};

export type Comment = {
  id: string;
  author: string;
  content: string;
  date: string;
};

export type Post = {
  id: string;
  board: string;
  title: string;
  content: string;
  author: string;
  date: string;
  likes: number;
  comments: number;
  commentList?: Comment[];
};
