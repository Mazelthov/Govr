# Govr - MVP SaaS Premium

MVP SaaS premium pour obligations juridiques corporate.

## 🚀 Technologies

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **React 19**

## 📦 Installation

```bash
npm install
```

## 🏃 Lancer le projet

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🎨 Design System

- **Palette premium** : Navy (#0B0F19) + Accent bleu (#4C9AFF)
- **Police** : Inter
- **Style** : Minimaliste, premium, inspiré de Finary/Qonto

## 📁 Structure

```
app/
├── obligations/         # Page principale - Dashboard avec Timeline/Liste
├── nouvelle-operation/  # Formulaire wizard pour créer une opération
├── profil/             # Profil société + zones upload documents
└── layout.tsx          # Layout global avec Sidebar + Header

components/
├── Sidebar.tsx         # Navigation principale
├── Header.tsx          # Header avec sélecteur d'entreprise
├── Card.tsx            # Card premium réutilisable
├── Button.tsx          # Bouton avec variantes
├── Badge.tsx           # Badge de statut
├── Modal.tsx           # Modale générique + ObligationModal
└── TimelineBar.tsx     # Barre Gantt pour timeline
```

## 📝 Notes

- MVP phase 1 : UI uniquement, aucune logique backend
- Navigation fonctionnelle entre les 3 pages principales
- Données statiques pour les obligations
- Placeholders pour l'analyse IA à venir
- Pas de shadcn-ui pour l'instant (base stable)
