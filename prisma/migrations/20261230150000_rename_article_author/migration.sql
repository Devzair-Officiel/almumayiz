-- Nom de marque actuel pour les nouveaux articles
ALTER TABLE "Article" ALTER COLUMN "author" SET DEFAULT 'AL-MUMAYYIZ';

-- Articles existants : uniquement l'ancienne valeur par défaut, à l'identique
UPDATE "Article" SET "author" = 'AL-MUMAYYIZ' WHERE "author" = 'AL MUMAYIZ';
