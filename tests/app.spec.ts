import { test, expect } from "@playwright/test";

test.describe("Application de Test Playwright", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("devrait afficher le titre principal", async ({ page }) => {
    const title = await page.getByTestId("main-title");
    await expect(title).toBeVisible();
    await expect(title).toHaveText("Application de Test Playwright");
  });

  test("devrait afficher le sous-titre", async ({ page }) => {
    const subtitle = await page.getByTestId("subtitle");
    await expect(subtitle).toBeVisible();
    await expect(subtitle).toContainText("Mini projet Angular");
  });
});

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

  test("devrait décrémenter le compteur", async ({ page }) => {
    const decrementBtn = await page.getByTestId("decrement-btn");
    const counter = await page.getByTestId("counter-value");

    await decrementBtn.click();
    await expect(counter).toHaveText("-1");

    await decrementBtn.click();
    await expect(counter).toHaveText("-2");
  });

  test("devrait réinitialiser le compteur", async ({ page }) => {
    const incrementBtn = await page.getByTestId("increment-btn");
    const resetBtn = await page.getByTestId("reset-btn");
    const counter = await page.getByTestId("counter-value");

    // Incrémenter plusieurs fois
    await incrementBtn.click();
    await incrementBtn.click();
    await incrementBtn.click();
    await expect(counter).toHaveText("3");

    // Réinitialiser
    await resetBtn.click();
    await expect(counter).toHaveText("0");
  });

  test("devrait gérer les opérations mixtes", async ({ page }) => {
    const incrementBtn = await page.getByTestId("increment-btn");
    const decrementBtn = await page.getByTestId("decrement-btn");
    const counter = await page.getByTestId("counter-value");

    await incrementBtn.click();
    await incrementBtn.click();
    await decrementBtn.click();
    await expect(counter).toHaveText("1");
  });
});

test.describe("Formulaire de Contact", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("devrait avoir tous les champs du formulaire", async ({ page }) => {
    await expect(page.getByTestId("name-input")).toBeVisible();
    await expect(page.getByTestId("email-input")).toBeVisible();
    await expect(page.getByTestId("message-input")).toBeVisible();
    await expect(page.getByTestId("submit-btn")).toBeVisible();
  });

  test("devrait remplir le formulaire", async ({ page }) => {
    await page.getByTestId("name-input").fill("John Doe");
    await page.getByTestId("email-input").fill("john@example.com");
    await page.getByTestId("message-input").fill("Ceci est un message de test");

    await expect(page.getByTestId("name-input")).toHaveValue("John Doe");
    await expect(page.getByTestId("email-input")).toHaveValue(
      "john@example.com"
    );
    await expect(page.getByTestId("message-input")).toHaveValue(
      "Ceci est un message de test"
    );
  });

  test("devrait soumettre le formulaire et afficher un message de confirmation", async ({
    page,
  }) => {
    await page.getByTestId("name-input").fill("Jane Smith");
    await page.getByTestId("email-input").fill("jane@example.com");
    await page.getByTestId("message-input").fill("Test message");

    await page.getByTestId("submit-btn").click();

    // Vérifier que le message de confirmation apparaît
    const submitMessage = await page.getByTestId("submit-message");
    await expect(submitMessage).toBeVisible();
    await expect(submitMessage).toContainText("Merci Jane Smith");
  });

  test("ne devrait pas soumettre un formulaire vide", async ({ page }) => {
    await page.getByTestId("submit-btn").click();

    // Le message de confirmation ne devrait pas apparaître
    const submitMessage = page.getByTestId("submit-message");
    await expect(submitMessage).not.toBeVisible();
  });
});

test.describe("Liste de Tâches", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("devrait afficher un message quand la liste est vide", async ({
    page,
  }) => {
    const emptyMessage = await page.getByTestId("empty-tasks");
    await expect(emptyMessage).toBeVisible();
    await expect(emptyMessage).toHaveText("Aucune tâche pour le moment");
  });

  test("devrait ajouter une tâche", async ({ page }) => {
    const taskInput = await page.getByTestId("task-input");
    const addBtn = await page.getByTestId("add-task-btn");

    await taskInput.fill("Ma première tâche");
    await addBtn.click();

    // Vérifier que la tâche est ajoutée
    const task = await page.getByTestId("task-item-0");
    await expect(task).toBeVisible();
    await expect(task).toContainText("Ma première tâche");

    // Le message vide ne devrait plus être visible
    await expect(page.getByTestId("empty-tasks")).not.toBeVisible();
  });

  test("devrait ajouter une tâche avec la touche Enter", async ({ page }) => {
    const taskInput = await page.getByTestId("task-input");

    await taskInput.fill("Tâche avec Enter");
    await taskInput.press("Enter");

    const task = await page.getByTestId("task-item-0");
    await expect(task).toBeVisible();
    await expect(task).toContainText("Tâche avec Enter");
  });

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

  test("devrait supprimer une tâche", async ({ page }) => {
    const taskInput = await page.getByTestId("task-input");
    const addBtn = await page.getByTestId("add-task-btn");

    // Ajouter une tâche
    await taskInput.fill("Tâche à supprimer");
    await addBtn.click();

    // Vérifier qu'elle existe
    const task = await page.getByTestId("task-item-0");
    await expect(task).toBeVisible();

    // Supprimer la tâche
    const deleteBtn = await page.getByTestId("delete-task-0");
    await deleteBtn.click();

    // Vérifier qu'elle n'existe plus
    await expect(task).not.toBeVisible();
    await expect(page.getByTestId("empty-tasks")).toBeVisible();
  });

  test("devrait supprimer la bonne tâche parmi plusieurs", async ({ page }) => {
    const taskInput = await page.getByTestId("task-input");
    const addBtn = await page.getByTestId("add-task-btn");

    // Ajouter 3 tâches
    await taskInput.fill("Tâche 1");
    await addBtn.click();
    await taskInput.fill("Tâche 2");
    await addBtn.click();
    await taskInput.fill("Tâche 3");
    await addBtn.click();

    // Supprimer la tâche du milieu
    await page.getByTestId("delete-task-1").click();

    // Vérifier que les tâches 1 et 3 sont toujours là
    await expect(page.getByTestId("task-item-0")).toContainText("Tâche 1");
    await expect(page.getByTestId("task-item-1")).toContainText("Tâche 3");
  });

  test("ne devrait pas ajouter une tâche vide", async ({ page }) => {
    const taskInput = await page.getByTestId("task-input");
    const addBtn = await page.getByTestId("add-task-btn");

    await taskInput.fill("   "); // Espaces seulement
    await addBtn.click();

    // La liste devrait rester vide
    await expect(page.getByTestId("empty-tasks")).toBeVisible();
  });
});

test.describe("Tests d'intégration", () => {
  test("devrait utiliser toutes les fonctionnalités ensemble", async ({
    page,
  }) => {
    await page.goto("/");

    // Utiliser le compteur
    await page.getByTestId("increment-btn").click();
    await page.getByTestId("increment-btn").click();
    await expect(page.getByTestId("counter-value")).toHaveText("2");

    // Ajouter des tâches
    await page.getByTestId("task-input").fill("Première tâche");
    await page.getByTestId("add-task-btn").click();
    await page.getByTestId("task-input").fill("Deuxième tâche");
    await page.getByTestId("add-task-btn").click();

    // Remplir le formulaire
    await page.getByTestId("name-input").fill("Test User");
    await page.getByTestId("email-input").fill("test@test.com");
    await page.getByTestId("message-input").fill("Message de test");
    await page.getByTestId("submit-btn").click();

    // Vérifier que tout fonctionne
    await expect(page.getByTestId("submit-message")).toBeVisible();
    await expect(page.getByTestId("task-item-0")).toBeVisible();
    await expect(page.getByTestId("task-item-1")).toBeVisible();
  });
});
