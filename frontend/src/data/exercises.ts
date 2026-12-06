import type { Exercise } from '../types/matrix';

export const EXERCISES: Exercise[] = [
  // FACILE
  { id: 'e1', level: 'easy', chapter: 1, type: 'qcm', question: 'Une matrice de dimension 3×2 possède :', options: ['3 colonnes et 2 lignes', '3 lignes et 2 colonnes', '6 lignes et 6 colonnes', '3 lignes et 3 colonnes'], correctIndex: 1, explanation: 'm×n signifie m lignes et n colonnes.' },
  { id: 'e2', level: 'easy', chapter: 1, type: 'qcm', question: 'Quelle matrice est l\'identité 3×3 ?', options: ['Tous les coefficients valent 1', '1 sur la diagonale principale, 0 ailleurs', '0 sur la diagonale, 1 ailleurs', 'Tous les coefficients valent 0'], correctIndex: 1, explanation: 'La matrice identité Iₙ a des 1 sur sa diagonale.' },
  { id: 'e3', level: 'easy', chapter: 2, type: 'numeric', question: 'Coefficient (1,1) de A+B avec A = [[1,2],[3,4]] et B = [[5,6],[7,8]].', correctValue: 6, tolerance: 0.001, explanation: '1 + 5 = 6.' },
  { id: 'e4', level: 'easy', chapter: 3, type: 'numeric', question: 'Calculez det([[2,1],[3,4]]).', correctValue: 5, tolerance: 0.001, explanation: '2×4 - 1×3 = 5.' },
  { id: 'e5', level: 'easy', chapter: 4, type: 'qcm', question: 'Un système Ax = b admet une solution unique si :', options: ['A est nulle', 'det(A) = 0', 'A est inversible (det ≠ 0)', 'A n\'est pas carrée'], correctIndex: 2, explanation: 'Si A est inversible, x = A⁻¹b.' },
  
  // INTERMÉDIAIRE
  { id: 'i1', level: 'intermediate', chapter: 2, type: 'qcm', question: 'Le produit A×B est valide lorsque :', options: ['A et B ont mêmes dimensions', 'colonnes(A) = lignes(B)', 'colonnes(A) = colonnes(B)', 'lignes(A) = lignes(B)'], correctIndex: 1, explanation: 'Règle ligne × colonne.' },
  { id: 'i2', level: 'intermediate', chapter: 2, type: 'numeric', question: 'Coefficient (1,2) du produit A×B avec A = [[1,2],[3,4]] et B = [[5,6],[7,8]].', correctValue: 22, tolerance: 0.001, explanation: '1×6 + 2×8 = 22.' },
  { id: 'i3', level: 'intermediate', chapter: 3, type: 'numeric', question: 'Calculez det([[1,2,3],[4,5,6],[7,8,10]]).', correctValue: -3, tolerance: 0.001, explanation: 'Par Sarrus : 230 - 233 = -3.' },
  { id: 'i4', level: 'intermediate', chapter: 3, type: 'qcm', question: 'Si det(A) = 0, alors :', options: ['A est inversible', 'A est la matrice identité', 'A n\'est pas inversible', 'A est symétrique'], correctIndex: 2, explanation: 'A est singulière.' },
  { id: 'i5', level: 'intermediate', chapter: 4, type: 'qcm', question: 'Dans une chaîne de Markov avec matrice de transition P, la distribution après k étapes vaut :', options: ['v₀ + P', 'v₀ · P^k', 'P · k', 'k · v₀'], correctIndex: 1, explanation: 'v_k = v₀ · P^k.' },

  // DIFFICILE
  { id: 'd1', level: 'difficult', chapter: 2, type: 'qcm', question: 'Quelle propriété est VRAIE en général ?', options: ['A×B = B×A toujours', 'A×B = B×A si A,B carrées', 'A×B ≠ B×A en général', 'A×B n\'existe pas si A,B carrées'], correctIndex: 2, explanation: 'Non-commutativité.' },
  { id: 'd2', level: 'difficult', chapter: 3, type: 'numeric', question: 'Calculez det([[4,7],[2,6]]).', correctValue: 10, tolerance: 0.001, explanation: '4×6 - 7×2 = 10.' },
  { id: 'd3', level: 'difficult', chapter: 3, type: 'numeric', question: 'Coefficient (1,1) de l\'inverse de [[4,7],[2,6]].', correctValue: 0.6, tolerance: 0.001, explanation: 'det = 10, A⁻¹ = (1/10)[[6,-7],[-2,4]].' },
  { id: 'd4', level: 'difficult', chapter: 4, type: 'qcm', question: 'Les matrices jouent un rôle central en calcul numérique car :', options: ['Elles remplacent les nombres', 'Elles permettent de représenter et résoudre des systèmes, transformations et modèles', 'Elles sont plus rapides que les scalaires', 'Elles évitent les calculs'], correctIndex: 1, explanation: 'Systèmes linéaires, modélisation, ML, etc.' },
  { id: 'd5', level: 'difficult', chapter: 4, type: 'numeric', question: 'Résolvez [[3,1],[1,2]]·x = [9,8]. Donnez x₁.', correctValue: 2, tolerance: 0.001, explanation: 'x = [2, 3], donc x₁ = 2.' },
];