<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                          BANNIÈRE PRINCIPALE                            -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

<div align="center">

# 📐 Portail Matrices

### Étude des opérations fondamentales sur les matrices en calcul numérique

*Une plateforme pédagogique interactive pour comprendre, manipuler et maîtriser les matrices*

<br>

<!-- BADGES PRINCIPAUX -->

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<br>

<!-- BADGES SECONDAIRES -->

[![Math.js](https://img.shields.io/badge/Math.js-1E40AF?style=for-the-badge&logo=javascript&logoColor=white)](https://mathjs.org/)
[![KaTeX](https://img.shields.io/badge/KaTeX-329F00?style=for-the-badge&logo=latex&logoColor=white)](https://katex.org/)
[![License](https://img.shields.io/badge/License-Académique-8B5CF6?style=for-the-badge)](./LICENSE)
[![Status](https://img.shields.io/badge/Statut-Terminé_✅-10B981?style=for-the-badge)]()

<br>

<!-- LOCALISATION -->

[![Université](https://img.shields.io/badge/Université-Fianarantsoa-1E3A8A?style=flat-square&logo=academia&logoColor=white)]()
[![ENI](https://img.shields.io/badge/École-ENI_Fianarantsoa-2563EB?style=flat-square)]()
[![Année](https://img.shields.io/badge/Année-2025–2026-3B82F6?style=flat-square)]()

<br>
<br>

> 🎓 **Projet universitaire** — Licence 3 · Génie Logiciel & Bases de Données
> 📅 **Année universitaire** : 2025 – 2026
> 🏫 **Établissement** : École Nationale d'Informatique de Fianarantsoa (ENI)

</div>

---

<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                            TABLE DES MATIÈRES                           -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

<div align="center">

## 📋 Table des matières

</div>

<table align="center">
<tr>
<td valign="top" width="50%">

- [🎯 À propos du projet](#-à-propos-du-projet)
- [✨ Fonctionnalités](#-fonctionnalités)
- [🖥️ Aperçu de l'application](#️-aperçu-de-lapplication)
- [🛠️ Technologies](#️-technologies)
- [🚀 Installation](#-installation)
- [📖 Guide d'utilisation](#-guide-dutilisation)

</td>
<td valign="top" width="50%">

- [📂 Structure du projet](#-structure-du-projet)
- [🧪 Tests](#-tests)
- [🎓 Contexte académique](#-contexte-académique)
- [👥 Auteurs](#-auteurs)
- [📄 Licence](#-licence)
- [🙏 Remerciements](#-remerciements)

</td>
</tr>
</table>

---

<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                            À PROPOS DU PROJET                           -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

## 🎯 À propos du projet

Ce projet est le **support pédagogique complémentaire** d'un mémoire universitaire sur le thème :

> ### 💡 « Étude des opérations fondamentales sur les matrices en calcul numérique »

Il s'inscrit dans le prolongement du chapitre **« Les objets de calculs »** de la leçon de Calcul Numérique, qui présente les **scalaires** (entiers ℕ, réels ℝ, complexes ℂ, rationnels ℚ). Le projet **étend cette notion** aux **matrices** — objets de calcul plus riches et essentiels au calcul numérique moderne.

L'application illustre de façon **interactive et visuelle** les **4 parties du mémoire** :

| # | Partie | Description |
|:---:|:---|:---|
| **1** | 📖 Introduction et définitions | Notion de matrice, notation aᵢⱼ, typologie |
| **2** | ➕ Addition, soustraction, multiplication | Compatibilité, produit ligne × colonne |
| **3** | 🧮 Déterminant et matrice inverse | Sarrus, Laplace, Gauss-Jordan |
| **4** | 🌍 Applications pratiques | Systèmes linéaires, Markov, transformations |

---

<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                              FONCTIONNALITÉS                            -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

## ✨ Fonctionnalités

<table>
<tr>
<td width="50%" valign="top">

### 📖 Cours interactif
4 chapitres progressifs couvrant l'intégralité du programme, avec :
- Formules mathématiques rendues via **KaTeX**
- Exemples numériques détaillés
- Extraits de code **Python / NumPy** copiables
- Illustrations visuelles de chaque type de matrice

### 🧮 Calculateur matriciel
Interface interactive pour effectuer toutes les opérations :
- **6 opérations** : addition, soustraction, multiplication, transposition, déterminant, inverse
- Matrices de **1×1 à 4×4**
- **8 exemples prêts à l'emploi** en un clic

</td>
<td width="50%" valign="top">

### 🔍 Calculs pas-à-pas
Chaque résultat est décomposé en **étapes arithmétiques lisibles** :
- Addition terme à terme
- Produits ligne × colonne
- Règle de Sarrus et développement de Laplace
- Gauss-Jordan et vérification A · A⁻¹ = I

### 📝 Exercices auto-corrigés
- **3 niveaux** : Facile · Intermédiaire · Difficile
- **QCM** et **saisie numérique**
- Correction immédiate avec **explications détaillées**
- **Score** global et possibilité de recommencer

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🐍 Génération Python
Chaque calcul génère automatiquement le **code Python / NumPy équivalent** :
- Prêt à copier en un clic
- Fidèle à l'opération effectuée
- Commenté et lisible

### 🎨 Design moderne
- Interface **responsive** (ordinateur, tablette, mobile)
- Palette **bleu académique et blanc**
- Animations discrètes et fluides
- Icônes modernes via **Lucide React**

</td>
<td width="50%" valign="top">

### 🖨️ Optimisé pour l'impression
- **Styles d'impression** dédiés
- Navbar et boutons masqués à l'impression
- Mise en page propre pour les **annexes du rapport**
- Captures d'écran nettes pour la soutenance

### ⚡ 100 % local
- **Aucun backend requis**
- **Aucun compte** nécessaire
- **Aucune connexion** internet après chargement
- Fonctionne même hors-ligne

</td>
</tr>
</table>

---

<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                           APERÇU DE L'APPLICATION                       -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

## 🖥️ Aperçu de l'application

<div align="center">

### 🏠 Page d'accueil
*Présentation du projet, sommaire et répartition des 4 membres*

<!-- Remplacer par un vrai screenshot -->
![Accueil](https://via.placeholder.com/900x500/2563eb/ffffff?text=Page+d%27accueil)

<br>

<table>
<tr>
<td width="50%">

### 📖 Cours
*4 chapitres avec formules et code*

![Cours](https://via.placeholder.com/450x300/3b82f6/ffffff?text=Page+Cours)

</td>
<td width="50%">

### 🧮 Calculateur
*Interface de calcul matriciel*

![Calculateur](https://via.placeholder.com/450x300/1e40af/ffffff?text=Calculateur+matriciel)

</td>
</tr>
<tr>
<td width="50%">

### 📝 Exercices
*Module d'entraînement auto-corrigé*

![Exercices](https://via.placeholder.com/450x300/8b5cf6/ffffff?text=Exercices+interactifs)

</td>
<td width="50%">

### 🔍 Résultat détaillé
*Étapes pas-à-pas avec code Python*

![Résultat](https://via.placeholder.com/450x300/10b981/ffffff?text=Calcul+pas-à-pas)

</td>
</tr>
</table>

</div>

> 💡 **Astuce** : après publication sur GitHub, remplace les URL `via.placeholder.com` par les **vraies captures** de ton application (hébergées dans un dossier `docs/screenshots/`).

---

<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                              TECHNOLOGIES                              -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

## 🛠️ Technologies

<div align="center">

### Frontend

[![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

### Bibliothèques spécialisées

[![Math.js](https://img.shields.io/badge/Math.js-1E40AF?style=for-the-badge&logo=javascript&logoColor=white)](https://mathjs.org/)
[![KaTeX](https://img.shields.io/badge/KaTeX-329F00?style=for-the-badge&logo=latex&logoColor=white)](https://katex.org/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)

</div>

<br>

| Technologie | Version | Rôle |
|:---:|:---:|:---|
| **React** | 18+ | Bibliothèque UI pour construire les composants |
| **TypeScript** | 5+ | Typage statique pour un code robuste |
| **Vite** | 5+ | Bundler ultra-rapide et serveur de développement |
| **Tailwind CSS** | 3+ | Framework CSS utilitaire pour le design |
| **React Router DOM** | 6+ | Routage côté client entre les pages |
| **Math.js** | 12+ | Calculs matriciels côté navigateur |
| **KaTeX** | 0.16+ | Rendu des formules mathématiques (LaTeX) |
| **Lucide React** | Dernière | Icônes modernes et légères |

> ⚠️ **Aucun backend requis** : tous les calculs s'effectuent côté navigateur avec Math.js.
> Les snippets **Python / NumPy** affichés sont des illustrations pédagogiques et ne sont pas exécutés.

---

<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                              INSTALLATION                              -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

## 🚀 Installation

### 📋 Prérequis

<div align="center">

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![npm](https://img.shields.io/badge/npm-9+-CB3837?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/)
[![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)](https://git-scm.com/)

</div>

- **Node.js** version **18** ou supérieure — [Télécharger](https://nodejs.org/)
- **npm** version **9** ou supérieure (fourni avec Node.js)
- **Git** pour cloner le projet — [Télécharger](https://git-scm.com/)

### 📥 Étapes d'installation

```bash
# 1️⃣ Cloner le dépôt
git clone https://github.com/[TON-USERNAME]/portail-matrices.git

# 2️⃣ Entrer dans le dossier du frontend
cd portail-matrices/frontend

# 3️⃣ Installer les dépendances
npm install

# 4️⃣ Lancer en mode développement
npm run dev