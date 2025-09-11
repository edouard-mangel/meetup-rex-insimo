---
# doc pour le config de cet encart : https://sli.dev/custom/#headmatter
theme: default
addons: []
# title of your slide, will inferred from the first header if not specified
title: "Meetup-Retro-Insimo"
# titleTemplate for the webpage, `%s` will be replaced by the slides deck's title
titleTemplate: "%s - 11/09/2025"
author: Edouard MANGEL
# keywords field for exported PDF, comma-delimited
keywords: "slidev, slides, presentation, vue, vuejs, insimo-retro, insimo, retro"
exportFilename: "Meetup-Retro-Insimo.pdf"
colorSchema: "dark"
layout: cover
class: sc_bg
favicon: https://www.insimo.com/wp-content/uploads/2013/12/fav.png

defaults:
  transition: slide-left|slide-right
---

# Refonte du hub de simulateurs par La Crafterie Tech
<br>

## Rétrospective
<br>


---
class: sc_bg
---

# 🎯 Objectifs de la prestation 
Hub pour les simulateurs de InSimo

## Contexte
InSimo fait des jeux vidéo pour chirurgiens, pour les aider à se former. 

Les simulateurs possèdent des parcours de formation intégrés, mais InSimo souhaite un hub pour gérer plusieurs simulateurs et améliorer l'expérience utilisateur.

Le hub actuel a été démarré en 2020, en vue2, mais il n'est plus maintenable, la migration vers vue3 semble compliquée.

<v-clicks>

C'est un frein aux évolutions souhaitées : 
  - gérer plusieurs simulateurs 
  - améliorer l'expérience utilisateur.

Le hub doit être fonctionnel pour le salon de la santé et de l'innovation **le 11 juin 2025, soit dans 8 semaines.**
</v-clicks>


--- 
class: sc_bg
---

# Objectifs fonctionnels et techniques 
Le but de la mission

<v-clicks>

## **Application front-end** 

Pour afficher des parcours de formation des nouveaux simulateurs. 

## **Plusieurs simulateurs** 

Intégration de plusieurs simulateurs pour une expérience d'apprentissage enrichie

## **Demandes explicites** 

L'application doit être facile à maintenir et à faire évoluer, pour ne pas se retrouver à nouveau avec un projet difficile à faire évoluer.
Présence de tests automatisés obligatoires, pour garantir la fiabilité sur le long terme. 

</v-clicks>

--- 
layout: default
class: sc_bg
--- 

# Déroulement de la prestation
Organisation du projet

## Comment collaborer efficacement avec le client ?

<v-clicks>

Comment récupérer les besoins ?

Quels outils utiliser ? 

Comment obtenir du feedback rapidement et en permanence ?

</v-clicks>

<v-click>

## Aligner le contrat sur le déroulé de la prestation

</v-click>

<v-clicks>

Comment aligner les intérêts avec le client ?

Forfait ou régie ?

Scope fixe ou best effort ?

</v-clicks>


---
class: sc_bg
---

# Forfait ou régie ? 
Scope fixe ou best effort ? 
<v-clicks>

Même si le client aimerait un forfait, le périmètre n'est pas assez clair pour que j'aie envie de m'y risquer.

Trop d'inconnues subsistent, d'un point de vue fonctionnel, comme le souhait d'avoir des comptes utilisateur ou non. 

Techniquement aussi, notamment sur l'interface avec les simulateurs Unity.
</v-clicks>

<v-click>

## Comment aligner les intérêts avec le client ?
</v-click>

<v-click>

Contrat type régie, aligné sur une démarche agile, avec un contrat qui fixe les itérations à une semaine. 
</v-click>
<v-clicks>

- Les objectifs sont fixés pour la semaine, avec des must-have et des nice-to-have.
- Aucun engagement contractuel de résultat.
- On part sur 2ETP, on augmente si nécessaire. 
</v-clicks>

--- 
class: sc_bg
---

# Budget
Comment gérer le budget dans un contexte incertain ?

## Qu'est-ce qu'on vend concrètement ? 
<v-clicks>

- Facturation à la demi-heure, on ne paie que le temps passé. 
- Si 10 jours/homme ont été dépensés, on doit prévenir le client avant d'en faire plus. 
</v-clicks>

--- 
layout: image-left
class: sc_bg
image: ./project_paradox.png
backgroundSize: contain
---

# Comment rassurer le client sur le fait qu'il aura ce qu'il attend ?

<v-clicks>

- On fait des rétros chaque semaine, montrer l'avancement et recueillir du feedback.
- On fixe des objectifs hebdomadaires, avec des must-have et des nice-to-have.
- On communique en permanence sur l'avancement et des éventuels problèmes.
- On déploie en continu, pour garantir un produit utilisable à tout moment.
- Si le client n'est pas satisfait, il peut arrêter la prestation à la fin de chaque itération, avec un préavis d'une semaine.

</v-clicks>

---
class: sc_bg
layout: section
---

# 🖼️ Maquettes fournies par InSimo


---
layout: image
title: '🖼️ Maquettes fournies par InSimo: 1'
image: ./spec1.png
--- 

<!-- 
Slide 1 : Image par défaut d'un parcours de formation avec un simulateur
-->

---
layout: image
title: '🖼️ Maquettes fournies par InSimo: 2'
image: ./spec2.png
--- 

<!-- 
Slide 2 : Image par défaut d'un parcours de formation avec un 2e simulateur
-->

---
title: '🖼️ Maquettes fournies par InSimo: 3'
layout: image
image: ./spec3.png
--- 

<!-- 
Slide 3 : Maquette de la page descriptif d'un exercice 
-->

---
title: '🖼️ Maquettes fournies par InSimo: 4'
layout: image
image: ./spec-results.png
--- 

<!-- 
Slide 3 : Maquette de la page des résultats de l'exécution d'un exercice 
-->

---
class: ro_bg
layout: default
title: '📆 Phase 1 : itérations 1 et 2'
---

# 📆 Réalisation du projet 
Collectif de free-lance "Mob first"

## Phase 1 : itérations 1 et 2 

### Equipe 
Collectif free-lance à 100%.

### Méthodologie 
<v-clicks>

- Intégration des maquettes "from scratch", 
- TDD 100%,
- Mob Programming pour toutes les tâches de développement. 

</v-clicks>

---
class: ro_bg
layout: default
title: '📆 Phase 2 : itérations 2 à 10'
---

# Réalisation du projet 
Par La Crafterie Tech

## 📆 Phase 2 : itérations 3 à 10

### Equipe 

Edouard MANGEL, Thomas Stocker, Marc Bouvier et certains membres du collectif free-lance à temps partiel 


---
class: ro_bg
---

# Changement d'équipe en cours de projet
Le point de vue de Marc, qui rejoint en cours de route.

## POV Marc
Ma compréhension de l'enjeu : produire et transmettre des pratiques en même temps.
Je n'ai pas été dans les réunions avec le client.

<v-click>

### Onboarding

</v-click>

<v-clicks>

- je suis arrivé en itération 3
- J'ai du mal à savoir ce qu'il faut faire
- Ca change tout le temps
- Pourquoi on réinvente la roue ?
- Des abstractions compliquées
- Dur de savoir quelles pratiques sont transmises au dev client
	- Est-ce que mon craft est le même que Edouard ou autre ?
	- Où mettre le curseur du good enough ?
</v-clicks>



---
class: ro_bg
---

# Méthodologie adaptée
A la fois aux besoins du client et à l'équipe dans sa nouvelle forme
<v-clicks>

- Utilisation de bibliothèque de composants Vue.js pour accélérer le développement
- TDD en majorité, mais plus systématique 
- Pair/Mob Programming réservé aux tâches complexes
- Travail en solo pour les tâches simples ou exploratoires
</v-clicks>

---
layout: image
class: ro_bg
image: ./project_XP.png
---

# Méthodologie XP



---
class: ro_bg
---

# 🛠️ Principales réalisations 
Ce qui a été livré 

<v-click>

## Application front-end
</v-click>
<v-clicks>

- Application web de hub pour Sim and Care et Robotis, 
- Parcours de formation des simulateurs
- Résultats des simulations

</v-clicks>
<v-click>

## Intégration à Electron pour packager une application desktop
</v-click>
<v-clicks>

- Lancement des processus Unity (Sim and Care et Robotis)
- Interprétation des données de configuration des simulateurs
- Récupération et analyse des résultats des simulations

</v-clicks>

---
layout: default
class: dis_bg
---

# 📊 Résultats mesurables 
KPIs, indicateurs de performance, résultats quantitatifs et qualitatifs

## Délais
<v-clicks>

✅ Anticipation des risques

✅ Livraison d'une version fonctionnelle pour chaque simulateur pour le salon. 

✅ Respect des délais,
</v-clicks>
<v-click>

## Conformité avec l'attendu 

</v-click>
<v-clicks>

✅ Prise en compte immédiate des retours de l'équipe InSimo,

✅ Aucun bug détecté pour les fonctionnalités livrées 💪

</v-clicks>

---
layout: default
class: dis_bg
---

# Apprentissages & recommandations 
Bilan de la prestation

## Ce qui a bien fonctionné
<v-clicks>

- Respect des délais et coût inférieur au budget prévu
- Application front-end fonctionnelle et maintenable
- Tests automatisés couvrant les principales fonctionnalités
- Collaboration efficace avec l'équipe InSimo
- Passation de connaissances réussie
</v-clicks>

<v-click>

## Ce qui pourrait être amélioré
</v-click>
<v-clicks>

- Scope flou en termes de répartition des rôles et responsabilités
- Difficulté à estimer certaines tâches 

</v-clicks>


---
layout: default
class: dis_bg
---

# Rétrospective des pratiques
 
## Injection de dépendances & architecture hexagonale
<v-clicks>

- InMemory pour l'infra : pas besoin de base de données
- Permet de retarder des choix et montrer rapidement de la valeur 👍
- Permet de commencer avec un modèle de données imparfait et d'itérer pour l'affiner 👍
- Fin de contrat : toujours pas de DB

</v-clicks>
<v-click>

## CI/CD & Trunk-based development
</v-click>
<v-clicks>

- Pipeline GitHub Actions pour tests et déploiement automatique
- Jamais de conflits de merge ! 
- Permet de livrer rapidement et fréquemment 👍
- Permet de détecter rapidement les régressions 👍
- Permet au client de voir l'avancement en temps réel 👍
</v-clicks>

---
class: dis_bg
---

# Rétrospective des pratiques : Mob Programming

## Avantages 
<v-clicks>

- Très efficace pour les tâches complexes, architecturales ou critiques
- Permet de partager les connaissances rapidement
- Efficace pour déterminer et maintenir un standard pour l'équipe
- Permet de prendre des décisions techniques rapidement

</v-clicks>
<v-click>

## Inconvénients
</v-click>

<v-clicks>

- Fatigant sur la durée, nécessite des pauses régulières
- Pas adapté pour les tâches simples ou exploratoires
- ⚠️ Il faut éviter que l'équipe change trop souvent
- Comme on se projette dans du temps court, on n'a pas besoin que l'équipe sache tout faire à tout moment. Il vaut mieux avoir quelques spécialisations plutôt que des rotations pénibles

</v-clicks>

---
class: dis_bg
---

# Rétrospective des pratiques Craft 
Récapitulatif 

## Les limites 

<v-clicks>

- Trouver le bon curseur, compromis entre délivrer et maintenir une qualité acceptable
- Dépend du scope (UI, comportement, ...)
- Dogmatique vs Pragmatique
	- "On fait du Mob tout le temps"
	- On en fait pas quand on considère que c'est pas optimal
</v-clicks>


<v-click>

## Un exemple de pragmatisme : connexion Websocket à Unity

</v-click>
<v-clicks>


- Contrat pas clair
- Exploratoire
- Perdu du temps à essayer de TDD
- Au final : rien ne vaut le debug quand on connait peu une technologie

</v-clicks>

---
class: dis_bg
---

# Rétrospective du partenariat 
Récapitulatif 


## Contractualisation de la dette technique
On peut s'autoriser des dettes techniques si on en est conscient par exemple : 

<v-clicks>

  - Forker 2 versions différentes pour 2 simulateurs du Salon
  - Donc Duplication
  - S'engager à merge après la deadline
</v-clicks>



---
layout: two-cols-header
class: sc_bg
zoom: 2
title: The end
---

# Merci pour votre attention !
