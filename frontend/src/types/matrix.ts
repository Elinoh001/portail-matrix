export type Matrix = number[][];

export interface Step {
  title: string;
  content: string;
}

export interface OperationResult {
  success: boolean;
  result?: Matrix;
  resultScalar?: number;
  steps: Step[];
  pythonCode?: string;
  error?: string;
}

export type MatrixOperation = 'add' | 'sub' | 'mul' | 'transpose' | 'det' | 'inverse';
export type ExerciseLevel = 'easy' | 'intermediate' | 'difficult';

export interface Exercise {
  id: string;
  level: ExerciseLevel;
  chapter: 1 | 2 | 3 | 4;
  question: string;
  type: 'qcm' | 'numeric';
  options?: string[];
  correctIndex?: number;
  correctValue?: number;
  tolerance?: number;
  explanation: string;
}