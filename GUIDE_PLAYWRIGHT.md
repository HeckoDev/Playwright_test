# Guide Playwright - Tests E2E pour Angular

## 📚 Table des matières

1. [Introduction à Playwright](#introduction)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Écriture des tests](#écriture-des-tests)
5. [Lancement des tests](#lancement-des-tests)
6. [Lecture des rapports](#lecture-des-rapports)
7. [Bonnes pratiques](#bonnes-pratiques)
8. [Commandes utiles](#commandes-utiles)

---

## 🎭 Introduction à Playwright {#introduction}

**Playwright** est un framework de test end-to-end (E2E) moderne développé par Microsoft. Il permet de tester des applications web en automatisant les interactions avec les navigateurs.

### Avantages de Playwright

- ✅ **Multi-navigateurs** : Support de Chromium, Firefox et WebKit
- ✅ **Rapide et fiable** : Tests stables avec auto-attente intelligente
- ✅ **Screenshots et vidéos** : Capture automatique des échecs
- ✅ **Mode debug** : Outils de débogage puissants
- ✅ **Parallélisation** : Exécution rapide des tests

---

## 📦 Installation {#installation}

### 1. Installer Playwright dans votre projet

```bash
# Installation de Playwright avec npm
npm init playwright@latest

# Ou l'ajouter à un projet existant
npm install -D @playwright/test
```

### 2. Installer les navigateurs

```bash
# Installer tous les navigateurs (Chromium, Firefox, WebKit)
npx playwright install

# Ou installer uniquement Chromium
npx playwright install chromium
```

### 3. Structure du projet après installation

```
votre-projet/
├── tests/                      # Dossier contenant les tests
│   ├── example.spec.ts        # Exemple de test
│   └── app.spec.ts            # Vos tests personnalisés
├── playwright.config.ts       # Configuration de Playwright
├── package.json
└── playwright-report/         # Rapports HTML (généré après les tests)
```

---

## ⚙️ Configuration {#configuration}

### Fichier `playwright.config.ts`

Voici une configuration de base pour un projet Angular :

```typescript
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests", // Dossier des tests
  fullyParallel: true, // Exécution parallèle
  forbidOnly: !!process.env.CI, // Empêche test.only en CI
  retries: process.env.CI ? 2 : 0, // Réessais en cas d'échec
  workers: process.env.CI ? 1 : undefined,
  reporter: "html", // Type de rapport

  use: {
    baseURL: "http://localhost:4200", // URL de l'application Angular
    trace: "on-first-retry", // Trace pour le debug
    screenshot: "only-on-failure", // Capture d'écran si échec
  },

  // Configuration des navigateurs
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],

  // Lancement automatique de l'application Angular
  webServer: {
    command: "cd demo-playwright && npm run start",
    url: "http://localhost:4200",
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
```

---

## ✍️ Écriture des tests {#écriture-des-tests}

### Structure d'un test

```typescript
import { test, expect } from "@playwright/test";

test.describe("Nom du groupe de tests", () => {
  // Exécuté avant chaque test
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("Description du test", async ({ page }) => {
    // Votre code de test ici
  });
});
```

### Exemple : Test d'un compteur

```typescript
import { test, expect } from "@playwright/test";

test.describe("Compteur", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("devrait commencer à 0", async ({ page }) => {
    const counter = await page.getByTestId("counter-value");
    await expect(counter).toHaveText("0");
  });

  test("devrait incrémenter le compteur", async ({ page }) => {
    const incrementBtn = await page.getByTestId("increment-btn");
    const counter = await page.getByTestId("counter-value");

    await incrementBtn.click();
    await expect(counter).toHaveText("1");

    await incrementBtn.click();
    await expect(counter).toHaveText("2");
  });
});
```

### Sélecteurs recommandés

#### 1. **data-testid** (Recommandé) ⭐

```html
<!-- Dans votre HTML -->
<button data-testid="submit-btn">Envoyer</button>
```

```typescript
// Dans vos tests
await page.getByTestId("submit-btn").click();
```

#### 2. **getByRole**

```typescript
await page.getByRole("button", { name: "Envoyer" }).click();
```

#### 3. **getByLabel**

```typescript
await page.getByLabel("Email").fill("test@example.com");
```

#### 4. **getByPlaceholder**

```typescript
await page.getByPlaceholder("Votre nom").fill("John Doe");
```

### Actions courantes

```typescript
// Navigation
await page.goto("http://localhost:4200");

// Clics
await page.getByTestId("my-button").click();

// Remplir un formulaire
await page.getByTestId("name-input").fill("John Doe");
await page.getByTestId("email-input").fill("john@example.com");

// Appuyer sur une touche
await page.getByTestId("task-input").press("Enter");

// Attendre un élément
await page.getByTestId("message").waitFor();

// Vérifier la visibilité
await expect(page.getByTestId("alert")).toBeVisible();

// Vérifier le texte
await expect(page.getByTestId("title")).toHaveText("Bonjour");

// Vérifier la valeur d'un input
await expect(page.getByTestId("email-input")).toHaveValue("test@example.com");

// Vérifier qu'un élément n'est pas visible
await expect(page.getByTestId("error")).not.toBeVisible();
```

### Test d'un formulaire complet

```typescript
test("devrait soumettre le formulaire", async ({ page }) => {
  // Remplir le formulaire
  await page.getByTestId("name-input").fill("Jane Smith");
  await page.getByTestId("email-input").fill("jane@example.com");
  await page.getByTestId("message-input").fill("Test message");

  // Soumettre
  await page.getByTestId("submit-btn").click();

  // Vérifier le message de confirmation
  const submitMessage = await page.getByTestId("submit-message");
  await expect(submitMessage).toBeVisible();
  await expect(submitMessage).toContainText("Merci Jane Smith");
});
```

### Test avec boucle

```typescript
test("devrait ajouter plusieurs tâches", async ({ page }) => {
  const taskInput = await page.getByTestId("task-input");
  const addBtn = await page.getByTestId("add-task-btn");

  // Ajouter 3 tâches
  for (let i = 1; i <= 3; i++) {
    await taskInput.fill(`Tâche ${i}`);
    await addBtn.click();
  }

  // Vérifier que les 3 tâches sont présentes
  for (let i = 0; i < 3; i++) {
    const task = await page.getByTestId(`task-item-${i}`);
    await expect(task).toBeVisible();
  }
});
```

---

## 🚀 Lancement des tests {#lancement-des-tests}

### Commandes de base

```bash
# Lancer tous les tests
npx playwright test

# Lancer les tests avec interface graphique (headed mode)
npx playwright test --headed

# Lancer les tests dans un navigateur spécifique
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Lancer un fichier de test spécifique
npx playwright test tests/app.spec.ts

# Lancer un test spécifique par son nom
npx playwright test -g "devrait incrémenter le compteur"

# Mode debug (ouvre l'inspecteur Playwright)
npx playwright test --debug

# Exécuter en série (un test à la fois)
npx playwright test --workers=1
```

### Options utiles

```bash
# Générer un rapport HTML après les tests
npx playwright test --reporter=html

# Afficher les tests dans le terminal avec détails
npx playwright test --reporter=list

# Réessayer les tests échoués
npx playwright test --retries=2

# Arrêter dès le premier échec
npx playwright test --max-failures=1

# Timeout personnalisé (en millisecondes)
npx playwright test --timeout=60000
```

### Mode UI (Interface graphique)

```bash
# Lancer Playwright en mode UI interactif
npx playwright test --ui
```

Ce mode offre :

- ✅ Exécution pas à pas
- ✅ Visualisation en temps réel
- ✅ Inspection des sélecteurs
- ✅ Historique des actions

---

## 📊 Lecture des rapports {#lecture-des-rapports}

### Rapport HTML

Après l'exécution des tests, un rapport HTML est généré automatiquement.

```bash
# Ouvrir le dernier rapport
npx playwright show-report

# Le rapport s'ouvrira dans votre navigateur sur http://localhost:9323
```

### Contenu du rapport

Le rapport HTML contient :

1. **Vue d'ensemble**

   - Nombre de tests réussis/échoués
   - Durée totale d'exécution
   - Taux de réussite par navigateur

2. **Détails des tests**

   - Nom et statut de chaque test
   - Durée d'exécution
   - Screenshots des échecs
   - Traces d'erreur détaillées

3. **Navigation**
   - Filtres par statut (passé/échoué/ignoré)
   - Filtres par navigateur
   - Recherche par nom de test

### Structure du rapport

```
playwright-report/
├── index.html              # Page principale du rapport
├── data/
│   └── ...                # Données des tests
└── trace/
    └── ...                # Traces de débogage
```

### Voir les traces

Pour les tests échoués, vous pouvez visualiser les traces :

```bash
# Ouvrir le viewer de traces
npx playwright show-trace playwright-report/data/trace-xxxxx.zip
```

Le viewer de traces montre :

- 📹 Capture vidéo de l'exécution
- 📸 Screenshots à chaque étape
- 🔍 DOM et styles à chaque instant
- 📡 Requêtes réseau
- 📝 Console logs

---

## ✨ Bonnes pratiques {#bonnes-pratiques}

### 1. Utiliser data-testid

❌ **À éviter** :

```typescript
await page.locator(".btn-primary").click(); // Fragile
```

✅ **Recommandé** :

```typescript
await page.getByTestId("submit-btn").click(); // Stable
```

### 2. Attendre explicitement si nécessaire

```typescript
// Playwright attend automatiquement, mais si besoin :
await page.getByTestId("loading").waitFor({ state: "hidden" });
await page.getByTestId("content").waitFor({ state: "visible" });
```

### 3. Grouper les tests logiquement

```typescript
test.describe("Authentification", () => {
  test.describe("Connexion", () => {
    test("avec des identifiants valides", async ({ page }) => {});
    test("avec un mot de passe invalide", async ({ page }) => {});
  });

  test.describe("Inscription", () => {
    test("avec un nouvel email", async ({ page }) => {});
  });
});
```

### 4. Isoler les tests

Chaque test doit être indépendant :

```typescript
test.beforeEach(async ({ page }) => {
  // Réinitialiser l'état avant chaque test
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
});
```

### 5. Utiliser des assertions claires

```typescript
// ❌ Pas assez spécifique
await expect(page.locator("div")).toBeVisible();

// ✅ Plus précis
await expect(page.getByTestId("success-message")).toHaveText(
  "Enregistré avec succès"
);
```

### 6. Tester les cas d'erreur

```typescript
test("ne devrait pas soumettre un formulaire vide", async ({ page }) => {
  await page.getByTestId("submit-btn").click();

  // Vérifier que le message d'erreur apparaît
  await expect(page.getByTestId("error-message")).toBeVisible();
});
```

---

## 🛠️ Commandes utiles {#commandes-utiles}

### Générateur de code

Playwright peut générer du code de test automatiquement :

```bash
# Enregistrer une session de navigation et générer le code
npx playwright codegen http://localhost:4200
```

### Installation et mise à jour

```bash
# Mettre à jour Playwright
npm install -D @playwright/test@latest

# Re-télécharger les navigateurs après mise à jour
npx playwright install
```

### Configuration du projet

```bash
# Voir la configuration actuelle
npx playwright show-config

# Lister les projets configurés
npx playwright list-projects
```

### Débogage

```bash
# Mode debug avec pause
npx playwright test --debug

# Ouvrir le Playwright Inspector
PWDEBUG=1 npx playwright test

# Ralentir l'exécution (en millisecondes)
npx playwright test --slowmo=1000
```

### CI/CD

Pour exécuter les tests en CI/CD :

```bash
# Installer les dépendances système et navigateurs
npx playwright install --with-deps

# Exécuter les tests en mode CI
CI=true npx playwright test
```

---

## 📝 Exemple complet

Voici un exemple complet de test pour notre application :

```typescript
import { test, expect } from "@playwright/test";

test.describe("Application de Test Playwright", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("devrait utiliser toutes les fonctionnalités", async ({ page }) => {
    // 1. Tester le compteur
    await page.getByTestId("increment-btn").click();
    await page.getByTestId("increment-btn").click();
    await expect(page.getByTestId("counter-value")).toHaveText("2");

    // 2. Ajouter des tâches
    await page.getByTestId("task-input").fill("Première tâche");
    await page.getByTestId("add-task-btn").click();
    await page.getByTestId("task-input").fill("Deuxième tâche");
    await page.getByTestId("add-task-btn").click();

    // Vérifier que les tâches sont présentes
    await expect(page.getByTestId("task-item-0")).toBeVisible();
    await expect(page.getByTestId("task-item-1")).toBeVisible();

    // 3. Remplir et soumettre le formulaire
    await page.getByTestId("name-input").fill("Test User");
    await page.getByTestId("email-input").fill("test@test.com");
    await page.getByTestId("message-input").fill("Message de test");
    await page.getByTestId("submit-btn").click();

    // 4. Vérifier le message de confirmation
    await expect(page.getByTestId("submit-message")).toBeVisible();
    await expect(page.getByTestId("submit-message")).toContainText(
      "Merci Test User"
    );
  });
});
```

---

## 🎯 Résumé des commandes essentielles

| Commande                                 | Description                     |
| ---------------------------------------- | ------------------------------- |
| `npx playwright install`                 | Installer les navigateurs       |
| `npx playwright test`                    | Lancer tous les tests           |
| `npx playwright test --headed`           | Lancer avec interface graphique |
| `npx playwright test --ui`               | Mode UI interactif              |
| `npx playwright test --debug`            | Mode debug                      |
| `npx playwright show-report`             | Ouvrir le rapport HTML          |
| `npx playwright codegen`                 | Générer du code de test         |
| `npx playwright test --project=chromium` | Tester sur Chromium uniquement  |

---

## 📚 Ressources complémentaires

- 📖 [Documentation officielle Playwright](https://playwright.dev)
- 🎓 [Guides et tutoriels](https://playwright.dev/docs/intro)
- 💬 [GitHub Discussions](https://github.com/microsoft/playwright/discussions)
- 🐛 [Signaler un bug](https://github.com/microsoft/playwright/issues)

---

**Bon test avec Playwright ! 🎭**
