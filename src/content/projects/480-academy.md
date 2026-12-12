---
title: "480 Academy"
description: "Plataforma de cursos online con tutor de IA en cada módulo y foro corregido por IA"
category: "saas"
technologies: ["Next.js", "TypeScript", "IA", "PostgreSQL", "Drizzle", "Stripe", "Vitest"]
img: "/hackaton/portada-login-astronauta.webp"
urls:
    live: ""
    repo: ""
---

> 🏆 **Proyecto ganador del Hackadó 480**, desarrollado en equipo para 480 Academy (Cuatroochenta).

**480 Academy** es una plataforma de cursos en vídeo para móvil y web. Cada módulo tiene su propio **tutor de IA**, que solo responde con lo que se explica en las clases y te dice **en qué minuto del vídeo está la respuesta**.

<video src="/hackaton/01-login-astronauta.mp4" class="w-full rounded-lg" autoplay loop muted playsinline></video>

## El problema

En un curso online las dudas se acumulan y el profesor no llega a todas. Los chatbots genéricos responden cualquier cosa, **incluso lo que no está en el temario**, y no ayudan a volver a la clase donde se explica.

## Qué hace

### Tutor IA por módulo

Responde en **1 o 2 segundos**, se limita al temario y enlaza el **minuto exacto** del vídeo. Si no basta, la duda pasa al profesor con un botón.

<video src="/hackaton/02-tutor-ia.mp4" class="w-full rounded-lg" autoplay loop muted playsinline></video>

### Foro con Sensei

Una **IA de decisión** valora en menos de 1 s si la respuesta de un alumno es correcta, aproximada o incorrecta, reparte puntos y lo celebra con confeti. El profesor siempre puede corregirla.

<video src="/hackaton/03-foro-sensei-correcta.mp4" class="w-full rounded-lg" autoplay loop muted playsinline></video>

<video src="/hackaton/04-foro-sensei-incorrecta.mp4" class="w-full rounded-lg" autoplay loop muted playsinline></video>

### Y además

- **Material de repaso, ejercicios y exámenes** generados por IA y revisados por el profesor antes de publicarse.
- **Radar para profesores**: dónde se atascan los alumnos y qué dudas siguen abiertas.
- **Ruta personalizada**, certificados verificables y pagos con Stripe (modo test).

## Cómo está hecho

- **Next.js 16, React 19 y TypeScript** con Tailwind y shadcn/ui. Diseñado primero para móvil y accesible.
- **PostgreSQL** (Neon, UE) con Drizzle y una API por capas, con roles y permisos por curso.
- **IA con privacidad**: se quitan del texto los datos personales antes de enviarlo al modelo, y TypeScript impide saltarse ese filtro. La IA **nunca escribe en la base de datos**: el código valida su JSON antes de guardar.
- **Proveedor de IA intercambiable**: Groq para el tutor y OpenRouter para Sensei.
- **Webhook de Stripe** verificado e idempotente.
- **TDD con Vitest**: más de 150 ficheros de tests.

## El premio

![Equipo ganador del Hackadó 480](/hackaton/premio.webp)

**Stack completo:** Next.js · React · TypeScript · Tailwind CSS · shadcn/ui · PostgreSQL · Drizzle · Neon · Groq · OpenRouter · Stripe · Cloudflare R2 · Zod · Vitest · Docker
