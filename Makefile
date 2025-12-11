.PHONY: help install start build test test-ui test-headed test-debug test-report clean

help:
	@echo "Commandes disponibles:"
	@echo "  make install       - Installer les dépendances npm et Playwright"
	@echo "  make start         - Démarrer l'application Angular"
	@echo "  make build         - Construire l'application"
	@echo "  make test          - Exécuter les tests Playwright"
	@echo "  make test-ui       - Exécuter les tests avec l'interface Playwright"
	@echo "  make test-headed   - Exécuter les tests en mode visible"
	@echo "  make test-debug    - Exécuter les tests en mode debug"
	@echo "  make test-report   - Afficher le rapport de tests"
	@echo "  make clean         - Nettoyer les fichiers temporaires"

install:
	npm install
	npx playwright install --with-deps

start:
	npm start

build:
	npm run build

test:
	npx playwright test

test-ui:
	npx playwright test --ui

test-headed:
	npx playwright test --headed

test-debug:
	npx playwright test --debug

test-report:
	npx playwright show-report

clean:
	rm -rf node_modules
	rm -rf test-results
	rm -rf playwright-report
	rm -rf .angular/cache
	rm -rf dist
