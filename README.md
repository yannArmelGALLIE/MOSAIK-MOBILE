# 🌿 MOSAIK Mobile

> **Système intelligent de détection de la mosaïque du manioc**  
> Application mobile React Native — AgriPulse Hackathon 2026 · AIA-CI · ENSA 60 ans

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-green)
![Platform](https://img.shields.io/badge/platform-Android%20%7C%20iOS-blue)
![Framework](https://img.shields.io/badge/React%20Native-0.74-61DAFB?logo=react)
![Expo](https://img.shields.io/badge/Expo%20SDK-51-000020?logo=expo)
![License](https://img.shields.io/badge/license-MIT-orange)
![Hackathon](https://img.shields.io/badge/AgriPulse-2026-brightgreen)

**Groupe AgroImpact — Mai 2026**

[📲 Télécharger l'APK](#-téléchargement) · [📖 Documentation](#-architecture) · [🤝 Contribuer](#-contribuer)

</div>

---

## 📋 Table des matières

- [À propos](#-à-propos)
- [Fonctionnalités](#-fonctionnalités)
- [Captures d'écran](#-captures-décran)
- [Architecture](#-architecture)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Structure du projet](#-structure-du-projet)
- [Scripts disponibles](#-scripts-disponibles)
- [Déploiement APK](#-déploiement-apk)
- [Repos liés](#-repos-liés)
- [Équipe](#-équipe)

---

## 🌿 À propos

La **mosaïque africaine du manioc (CMD)** est causée par le *Cassava Mosaic Virus* et peut détruire jusqu'à **80% des récoltes**. En Côte d'Ivoire, le manioc est cultivé par près de **60% des ménages ruraux** — une attaque non détectée à temps peut ruiner une famille entière.

**MOSAIK** donne à chaque paysan ivoirien, quelle que soit sa langue ou son niveau d'alphabétisation, les outils d'un agronome expert — **dans la paume de sa main**.

### Ce que fait l'application

| Module | Description |
|--------|-------------|
| 📷 **Détection IA** | Photo d'une feuille → diagnostic instantané avec niveau de sévérité |
| 🗺️ **Carte des risques** | Visualisation géospatiale des foyers actifs et corridors de propagation |
| 🔔 **Alertes temps réel** | Notifications push aux agriculteurs, coopératives et services agricoles |
| 💬 **Conseils personnalisés** | Recommandations adaptées à la sévérité, la saison et la variété cultivée |
| 🗣️ **Langues locales** | Interface vocale en Dioula, Baoulé, Bété — une première en Afrique de l'Ouest |
| 📡 **Mode hors-ligne** | Diagnostic IA sans Internet — adapté aux zones rurales ivoiriennes |

### Alignement ODD

```
ODD 1 — Pas de pauvreté      : amélioration des revenus des petits exploitants
ODD 2 — Faim Zéro            : réduction des pertes agricoles de 40 à 60%
ODD 9 — Innovation            : IA et numérique au service de l'agriculture africaine
ODD 13 — Action climatique    : adaptation et résilience face aux menaces biologiques
```

---

## ✨ Fonctionnalités

### 🤖 Détection IA par image
- Analyse d'une photo de feuille en **< 3 secondes**
- 5 classes de diagnostic : `Saine` · `Mosaïque légère` · `Mosaïque sévère` · `Bactériose` · `Acariens`
- Précision ≥ 90% (référence Kaggle Cassava 2021)
- **Mode hors-ligne** : modèle TFLite embarqué dans l'app

### 🗺️ Cartographie géospatiale
- Géolocalisation automatique des diagnostics (GPS)
- Carte des zones à risque en temps réel
- Visualisation des corridors de propagation

### 🗣️ Accessibilité multilingue
- Interface disponible en **Français**, **Dioula**, **Baoulé**, **Bété**
- Synthèse vocale des alertes et recommandations (Coqui TTS)
- Adapté aux agriculteurs non alphabétisés en français

### 📡 Mode hors-ligne
- Diagnostic IA fonctionnel sans connexion
- Synchronisation automatique au retour en zone couverte
- Stockage local des diagnostics en attente

### 🔔 Alertes & Notifications
- Push notifications en temps réel (Expo Notifications)
- Alertes SMS via Twilio pour les agriculteurs sans smartphone
- Tableau de bord consolidé pour les coopératives et services agricoles

---

## 📱 Captures d'écran

```
[ À venir — captures de la version démo ]

Écran d'accueil    Diagnostic IA    Carte des risques    Conseils
     🏠                 📷               🗺️                  💬
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│          APP MOBILE — React Native + Expo           │
│   (ce repo : mosaik-mobile)                         │
└──────────────────┬──────────────────────────────────┘
                   │  API REST / WebSocket / MQTT
                   ▼
┌─────────────────────────────────────────────────────┐
│       BACKEND — Node.js + Express (Railway)         │
│   (repo séparé : mosaik-api)                        │
│   ┌─────────────┬──────────────┬──────────────┐     │
│   │ PostgreSQL  │  FastAPI IA  │ MQTT Broker  │     │
│   └─────────────┴──────────────┴──────────────┘     │
└──────────────────┬──────────────────────────────────┘
                   │  Internet
                   ▼
┌─────────────────────────────────────────────────────┐
│    RASPBERRY PI — Passerelle + Point d'accès Wi-Fi  │
└──────────────────┬──────────────────────────────────┘
                   │  LoRa 868MHz
                   ▼
┌─────────────────────────────────────────────────────┐
│            NŒUDS ESP32 sur parcelles                │
└─────────────────────────────────────────────────────┘
```

### Stack Frontend (ce repo)

| Catégorie | Technologie | Usage |
|-----------|-------------|-------|
| **Framework** | React Native 0.74 | Cross-platform Android/iOS |
| **Toolchain** | Expo SDK 51 | APIs natives : caméra, GPS, notifications |
| **Navigation** | Expo Router v3 | Navigation fichiers — stack, tabs, modals |
| **UI** | NativeWind 4 | Tailwind CSS adapté React Native |
| **Graphiques** | Victory Native XL | Séries temporelles capteurs |
| **Cartes** | react-native-maps | Carte interactive des parcelles |
| **Data** | React Query (TanStack) | Fetching, cache, synchronisation API |
| **State** | Zustand | State management global léger |
| **WebSocket** | Socket.IO client | Données temps réel |
| **i18n** | i18next + react-i18next | Traduction FR / Dioula / Baoulé |
| **IA offline** | TensorFlow Lite | Modèle de détection embarqué |

### Accès aux composants natifs

| Module Expo | Fonctionnalité |
|-------------|---------------|
| `expo-camera` | Caméra + scanner QR Code |
| `expo-location` | GPS — géolocalisation parcelles |
| `expo-notifications` | Alertes push temps réel |
| `expo-haptics` | Vibration sur alerte critique |
| `expo-secure-store` | Stockage sécurisé tokens JWT |
| `expo-network` | Vérification état connexion |
| `expo-image-picker` | Capture/sélection photo feuille |

---

## ✅ Prérequis

Avant de commencer, assure-toi d'avoir installé :

- **Node.js** ≥ 20 LTS — [nodejs.org](https://nodejs.org)
- **npm** ≥ 10 ou **yarn** ≥ 1.22
- **Expo CLI** — `npm install -g expo-cli`
- **EAS CLI** (pour le build APK) — `npm install -g eas-cli`
- **Expo Go** sur ton téléphone Android/iOS — [expo.dev/go](https://expo.dev/go)

> 💡 **Pas besoin d'Android Studio ou Xcode** pour développer — Expo Go suffit.

---

## 🚀 Installation

### 1. Cloner le repo

```bash
git clone https://github.com/AgroImpact/mosaik-mobile.git
cd mosaik-mobile
```

### 2. Installer les dépendances

```bash
npm install
# ou
yarn install
```

### 3. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Ouvre `.env` et remplis les valeurs :

```env
# API Backend
EXPO_PUBLIC_API_URL=https://mosaik-api.railway.app
EXPO_PUBLIC_WS_URL=wss://mosaik-api.railway.app

# IA
EXPO_PUBLIC_AI_API_URL=https://mosaik-ai.railway.app

# Météo (Open-Meteo — pas de clé requise)
EXPO_PUBLIC_WEATHER_URL=https://api.open-meteo.com/v1

# SMS Twilio (optionnel pour dev local)
EXPO_PUBLIC_TWILIO_ENABLED=false

# Maps
EXPO_PUBLIC_MAPS_PROVIDER=openstreetmap
```

### 4. Lancer en développement

```bash
npx expo start
```

Puis scanne le QR Code avec **Expo Go** sur ton téléphone.

---

## ⚙️ Configuration

### Variables d'environnement

| Variable | Description | Requis |
|----------|-------------|--------|
| `EXPO_PUBLIC_API_URL` | URL du backend Node.js | ✅ |
| `EXPO_PUBLIC_WS_URL` | URL WebSocket (Socket.IO) | ✅ |
| `EXPO_PUBLIC_AI_API_URL` | URL du serveur IA FastAPI | ✅ |
| `EXPO_PUBLIC_WEATHER_URL` | API météo Open-Meteo | ✅ |
| `EXPO_PUBLIC_TWILIO_ENABLED` | Activer les SMS Twilio | ❌ |

### Langues disponibles

Les traductions sont dans `src/locales/` :

```
src/locales/
├── fr.json       ← Français (défaut)
├── dioula.json   ← Dioula / Jula
├── baoule.json   ← Baoulé
└── bete.json     ← Bété
```

Pour ajouter une langue, crée un nouveau fichier JSON et déclare-le dans `src/i18n/config.ts`.

### Modèle IA hors-ligne

Le modèle TFLite est dans `assets/models/mosaik_v1.tflite`.  
Pour mettre à jour le modèle :

```bash
# Placer le nouveau modèle
cp /chemin/vers/mosaik_vX.tflite assets/models/mosaik_v1.tflite

# Mettre à jour la version dans app.config.js
```

---

## 📁 Structure du projet

```
mosaik-mobile/
│
├── app/                          # Routes Expo Router
│   ├── (auth)/
│   │   ├── login.tsx             # Écran de connexion
│   │   └── register.tsx          # Inscription
│   ├── (tabs)/
│   │   ├── index.tsx             # Accueil — dashboard
│   │   ├── diagnostic.tsx        # Diagnostic IA par photo
│   │   ├── carte.tsx             # Carte des zones à risque
│   │   ├── alertes.tsx           # Liste des alertes
│   │   └── profil.tsx            # Profil agriculteur
│   └── _layout.tsx               # Layout racine
│
├── src/
│   ├── components/               # Composants réutilisables
│   │   ├── ui/                   # Boutons, cartes, badges
│   │   ├── diagnostic/           # Composants diagnostic IA
│   │   ├── map/                  # Composants carte
│   │   └── charts/               # Graphiques Victory Native
│   │
│   ├── hooks/                    # Custom hooks
│   │   ├── useCamera.ts          # Caméra + permissions
│   │   ├── useDiagnostic.ts      # Appel API diagnostic IA
│   │   ├── useLocation.ts        # GPS + géolocalisation
│   │   └── useOffline.ts         # Gestion mode hors-ligne
│   │
│   ├── services/                 # Appels API
│   │   ├── api.ts                # Client Axios configuré
│   │   ├── ai.service.ts         # Appels vers FastAPI IA
│   │   ├── parcelles.service.ts  # CRUD parcelles
│   │   └── alertes.service.ts    # Alertes et notifications
│   │
│   ├── store/                    # Zustand stores
│   │   ├── auth.store.ts         # Authentification
│   │   ├── diagnostic.store.ts   # Résultats diagnostics
│   │   └── offline.store.ts      # Queue hors-ligne
│   │
│   ├── locales/                  # Fichiers de traduction
│   │   ├── fr.json
│   │   ├── dioula.json
│   │   ├── baoule.json
│   │   └── bete.json
│   │
│   ├── i18n/                     # Configuration i18next
│   │   └── config.ts
│   │
│   ├── types/                    # Types TypeScript
│   │   ├── diagnostic.types.ts
│   │   ├── parcelle.types.ts
│   │   └── alerte.types.ts
│   │
│   └── utils/                    # Utilitaires
│       ├── image.utils.ts        # Compression/traitement image
│       └── offline.utils.ts      # Synchronisation offline
│
├── assets/
│   ├── models/
│   │   └── mosaik_v1.tflite     # Modèle IA hors-ligne
│   ├── images/
│   └── fonts/
│
├── landing/                      # Page vitrine de téléchargement
│   ├── index.html
│   ├── style.css
│   └── qr-generator.js
│
├── app.config.js                 # Configuration Expo
├── eas.json                      # Configuration EAS Build
├── .env.example                  # Variables d'environnement (template)
├── package.json
└── tsconfig.json
```

---

## 📜 Scripts disponibles

```bash
# Développement
npx expo start              # Lancer le serveur de dev
npx expo start --android    # Lancer sur émulateur Android
npx expo start --ios        # Lancer sur simulateur iOS
npx expo start --tunnel     # Tunnel ngrok (réseau limité)

# Build
eas build --platform android --profile preview    # APK pour tests
eas build --platform android --profile production # AAB pour Play Store
eas build --platform ios --profile preview        # IPA pour TestFlight

# Mise à jour OTA
eas update --branch preview --message "Fix diagnostic offline"

# Lint & Type check
npm run lint                # ESLint
npm run type-check          # TypeScript check

# Tests
npm run test                # Jest
npm run test:e2e            # Detox (end-to-end)
```

---

## 📲 Téléchargement

### Télécharger l'APK Android

> Scan du QR Code ou lien direct :

```
🔗 https://mosaik.vercel.app/download
```

**Processus de build :**

```bash
# 1. Connexion EAS
eas login

# 2. Configurer le projet
eas build:configure

# 3. Générer l'APK (preview — pas besoin de store)
eas build --platform android --profile preview

# 4. Récupérer le lien de téléchargement et mettre à jour la landing page
```

Le lien APK est automatiquement placé sur la landing page dans `landing/index.html`.

---

## 🔗 Repos liés

| Repo | Description | Lien |
|------|-------------|------|
| `mosaik-mobile` | **Ce repo** — App React Native + Landing page | ← ici |
| `mosaik-api` | Backend Node.js + Express + PostgreSQL | [github.com/AgroImpact/mosaik-api](https://github.com/AgroImpact/mosaik-api) |
| `mosaik-ai` | Serveur IA Python + FastAPI + TFLite | [github.com/AgroImpact/mosaik-ai](https://github.com/AgroImpact/mosaik-ai) |

---

## 🤝 Contribuer

Les contributions sont les bienvenues !

```bash
# 1. Fork le projet
# 2. Crée ta branche
git checkout -b feature/ma-fonctionnalite

# 3. Commit
git commit -m "feat: ajouter détection hors-ligne"

# 4. Push
git push origin feature/ma-fonctionnalite

# 5. Ouvre une Pull Request
```

### Convention de commits

```
feat:     Nouvelle fonctionnalité
fix:      Correction de bug
docs:     Documentation
style:    Formatage (pas de changement logique)
refactor: Refactoring
test:     Tests
chore:    Maintenance
```

---

## 📄 Licence

MIT © 2026 AgroImpact — MOSAIK

---

<div align="center">

**MOSAIK — Pour une agriculture ivoirienne intelligente et résiliente.**

*AgriPulse Hackathon 2026 · AIA-CI · ENSA 60 ans · Côte d'Ivoire*

</div>