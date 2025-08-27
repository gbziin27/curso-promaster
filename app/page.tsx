"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Star,
  Code,
  BookOpen,
  Trophy,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Play,
  Download,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  PlayCircle,
  X,
} from "lucide-react"

import { useAuth } from "@/contexts/auth-context"
import { UserMenu } from "@/components/user-menu"
import Link from "next/link"

export default function ProMasterPage() {
  const { user } = useAuth()
  const [selectedLevel, setSelectedLevel] = useState("iniciante")
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null)
  const [currentCourse, setCurrentCourse] = useState<string | null>(null)
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0)
  const [completedLessons, setCompletedLessons] = useState<{ [key: string]: boolean[] }>({})
  const [activeLesson, setActiveLesson] = useState(null)

  const courses = {
    iniciante: [
      {
        id: "fundamentos",
        title: "Fundamentos da Programação",
        description: "Aprenda os conceitos básicos de lógica de programação e algoritmos",
        duration: "4 semanas",
        lessons: 24,
        progress: 0,
        image: "/programming-fundamentals-illustration.png",
        topics: ["Variáveis", "Estruturas de Controle", "Funções", "Arrays"],
        detailedLessons: [
          {
            title: "1. Introdução à Programação",
            duration: "45min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/8mei6uVttho",
            content:
              "Nesta aula você aprenderá os conceitos fundamentais da programação, incluindo o que é um algoritmo, como os computadores processam informações e os primeiros passos para pensar como um programador. Vamos explorar diferentes linguagens de programação e suas aplicações no mundo real.",
          },
          {
            title: "2. Variáveis e Tipos de Dados",
            duration: "60min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/iF2MdbrTiBM",
            content:
              "Descubra como armazenar e manipular informações usando variáveis. Aprenda sobre diferentes tipos de dados como números, texto, booleanos e como escolher o tipo correto para cada situação. Inclui exercícios práticos para fixar o conhecimento.",
          },
          {
            title: "3. Operadores Matemáticos",
            duration: "40min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/mstMhMT_UeA",
            content:
              "Domine os operadores matemáticos básicos e avançados. Aprenda a realizar cálculos, comparações e operações lógicas. Vamos praticar com exemplos do dia a dia e criar pequenos programas de cálculo.",
          },
          {
            title: "4. Estruturas Condicionais (if/else)",
            duration: "55min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/gMxQ8vxH9Vk",
            content:
              "Aprenda a tomar decisões no código usando estruturas condicionais. Entenda como usar if, else, elif e operadores de comparação para criar programas que respondem a diferentes situações e entradas do usuário.",
          },
          {
            title: "5. Loops e Repetições",
            duration: "50min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/8mei6uVttho",
            content:
              "Descubra o poder dos loops para automatizar tarefas repetitivas. Aprenda sobre for, while e como evitar loops infinitos. Pratique com exercícios que mostram a eficiência dos loops na programação.",
          },
          {
            title: "6. Funções Básicas",
            duration: "65min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/iF2MdbrTiBM",
            content:
              "Organize seu código criando funções reutilizáveis. Aprenda sobre parâmetros, valores de retorno e escopo de variáveis. Vamos criar funções úteis que podem ser usadas em diferentes partes do programa.",
          },
          {
            title: "7. Arrays e Listas",
            duration: "70min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/mstMhMT_UeA",
            content:
              "Trabalhe com coleções de dados usando arrays e listas. Aprenda a adicionar, remover e manipular elementos, além de percorrer listas com loops. Inclui exercícios práticos com dados reais.",
          },
          {
            title: "8. Projeto Prático: Calculadora",
            duration: "90min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/gMxQ8vxH9Vk",
            content:
              "Coloque tudo em prática criando uma calculadora completa! Este projeto integra todos os conceitos aprendidos: variáveis, operadores, condicionais, loops e funções. Você terá uma aplicação funcional para seu portfólio.",
          },
        ],
      },
      {
        id: "html-css",
        title: "HTML & CSS Essencial",
        description: "Domine a criação de páginas web responsivas e modernas",
        duration: "3 semanas",
        lessons: 18,
        progress: 0,
        image: "/html-css-web-development.png",
        topics: ["HTML5", "CSS3", "Flexbox", "Grid Layout"],
        detailedLessons: [
          {
            title: "1. Estrutura HTML Básica",
            duration: "40min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/Ejkb_YpuHWs",
            content:
              "Aprenda a estrutura fundamental de uma página HTML. Entenda as tags essenciais como html, head, body e como organizar o conteúdo de forma semântica. Vamos criar sua primeira página web do zero.",
          },
          {
            title: "2. Tags e Elementos HTML",
            duration: "50min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/epDCjksKMmQ",
            content:
              "Explore as principais tags HTML para texto, imagens, links e listas. Aprenda sobre atributos, como criar formulários básicos e a importância da semântica para acessibilidade e SEO.",
          },
          {
            title: "3. CSS Básico e Seletores",
            duration: "45min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/Icf5D3fEKbM",
            content:
              "Introdução ao CSS para estilizar suas páginas. Aprenda sobre seletores, propriedades básicas de cor, fonte e espaçamento. Vamos transformar uma página HTML simples em algo visualmente atrativo.",
          },
          {
            title: "4. Box Model e Layout",
            duration: "60min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/rXuHGLzSmSE",
            content:
              "Entenda o modelo de caixa do CSS e como controlar margens, padding, bordas e dimensões. Aprenda sobre display, position e como elementos se comportam na página.",
          },
          {
            title: "5. Flexbox Layout",
            duration: "55min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/P9TrFDMFnBM",
            content:
              "Domine o Flexbox para criar layouts flexíveis e responsivos. Aprenda sobre flex containers, flex items e as propriedades que controlam alinhamento e distribuição de espaço.",
          },
          {
            title: "6. CSS Grid",
            duration: "65min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/txZq7Laz7_4",
            content:
              "Explore o CSS Grid para layouts bidimensionais complexos. Aprenda a criar grades, posicionar elementos e criar designs responsivos avançados com menos código.",
          },
          {
            title: "7. Responsividade e Media Queries",
            duration: "70min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/ZYV6dYtz4HA",
            content:
              "Torne suas páginas responsivas para todos os dispositivos. Aprenda sobre media queries, breakpoints e técnicas para adaptar o layout a diferentes tamanhos de tela.",
          },
          {
            title: "8. Projeto: Landing Page Responsiva",
            duration: "120min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/B-ytMSuwbf8",
            content:
              "Projeto final integrando todos os conceitos! Crie uma landing page profissional e responsiva usando HTML semântico, CSS moderno, Flexbox e Grid. Perfeito para seu portfólio.",
          },
        ],
      },
      {
        id: "javascript-basico",
        title: "JavaScript Básico",
        description: "Introdução à linguagem mais popular da web",
        duration: "5 semanas",
        lessons: 30,
        progress: 0,
        image: "/javascript-code.png",
        topics: ["Sintaxe", "DOM", "Eventos", "APIs"],
        detailedLessons: [
          {
            title: "1. Sintaxe JavaScript",
            duration: "50min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/1-w1RfGIov4",
            content:
              "Aprenda a sintaxe fundamental do JavaScript. Entenda como declarar variáveis, criar comentários e as regras básicas da linguagem. Vamos configurar o ambiente de desenvolvimento e executar os primeiros códigos.",
          },
          {
            title: "2. Variáveis let, const, var",
            duration: "45min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/EdWuxZVBEMA",
            content:
              "Entenda as diferenças entre let, const e var. Aprenda sobre escopo de variáveis, hoisting e as melhores práticas para declaração de variáveis em JavaScript moderno.",
          },
          {
            title: "3. Funções e Arrow Functions",
            duration: "60min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/TkD0QMyBa28",
            content:
              "Domine as funções em JavaScript, desde a sintaxe tradicional até as arrow functions. Aprenda sobre parâmetros, return, funções anônimas e callbacks básicos.",
          },
          {
            title: "4. Objetos e Arrays",
            duration: "55min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/LUODW3Tv2oI",
            content:
              "Trabalhe com estruturas de dados complexas. Aprenda a criar e manipular objetos e arrays, acessar propriedades, usar métodos úteis como map, filter e reduce.",
          },
          {
            title: "5. DOM Manipulation",
            duration: "70min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/EdWuxZVBEMA",
            content:
              "Conecte JavaScript com HTML através do DOM. Aprenda a selecionar elementos, modificar conteúdo, alterar estilos e criar interatividade nas suas páginas web.",
          },
          {
            title: "6. Eventos e Event Listeners",
            duration: "65min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/XQEfWd1lh4Q",
            content:
              "Torne suas páginas interativas com eventos. Aprenda sobre click, submit, load e outros eventos, como capturá-los e responder às ações do usuário.",
          },
          {
            title: "7. Fetch API e AJAX",
            duration: "75min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/cuEtnrL9-H0",
            content:
              "Conecte-se com APIs externas usando Fetch. Aprenda sobre requisições HTTP, promises, async/await e como trabalhar com dados JSON de serviços web.",
          },
          {
            title: "8. Projeto: App de Lista de Tarefas",
            duration: "150min",
            completed: false,
            videoUrl: "https://www.youtube.com/embed/G0jO8kUrg-I",
            content:
              "Projeto completo integrando todos os conceitos! Crie um aplicativo de lista de tarefas com adicionar, remover, marcar como concluído e persistência local. Uma aplicação real para seu portfólio.",
          },
        ],
      },
    ],
    intermediario: [
      {
        id: "react",
        title: "React Fundamentals",
        description: "Construa aplicações web interativas com React",
        duration: "6 semanas",
        lessons: 36,
        progress: 0,
        image: "/react-javascript-framework.png",
        topics: ["Components", "Hooks", "State", "Props"],
        detailedLessons: [
          {
            title: "1. Introdução ao React",
            duration: "60min",
            completed: false,
            content:
              "Descubra o React e sua filosofia de componentes. Aprenda sobre Virtual DOM, JSX e como o React revolucionou o desenvolvimento frontend. Vamos configurar o ambiente e criar o primeiro componente.",
          },
          {
            title: "2. JSX e Componentes",
            duration: "55min",
            completed: false,
            content:
              "Domine o JSX e a criação de componentes funcionais. Aprenda as regras do JSX, como incorporar JavaScript no markup e criar componentes reutilizáveis e organizados.",
          },
          {
            title: "3. Props e State",
            duration: "70min",
            completed: false,
            content:
              "Entenda como passar dados entre componentes com props e gerenciar estado interno. Aprenda sobre imutabilidade, fluxo de dados unidirecional e boas práticas de gerenciamento de estado.",
          },
          {
            title: "4. Hooks: useState e useEffect",
            duration: "80min",
            completed: false,
            content:
              "Explore os hooks fundamentais do React. Aprenda a gerenciar estado com useState e efeitos colaterais com useEffect. Entenda o ciclo de vida dos componentes funcionais.",
          },
          {
            title: "5. Manipulação de Eventos",
            duration: "65min",
            completed: false,
            content:
              "Torne seus componentes interativos com manipulação de eventos. Aprenda sobre SyntheticEvents, binding de funções e como lidar com formulários de forma eficiente.",
          },
          {
            title: "6. Formulários em React",
            duration: "75min",
            completed: false,
            content:
              "Crie formulários robustos e controlados. Aprenda sobre controlled components, validação, manipulação de múltiplos inputs e bibliotecas populares para formulários.",
          },
          {
            title: "7. Context API",
            duration: "85min",
            completed: false,
            content:
              "Gerencie estado global com Context API. Aprenda quando usar Context, como evitar prop drilling e criar providers eficientes para compartilhar dados entre componentes.",
          },
          {
            title: "8. Roteamento com React Router",
            duration: "90min",
            completed: false,
            content:
              "Crie aplicações de múltiplas páginas com React Router. Aprenda sobre roteamento dinâmico, parâmetros de URL, navegação programática e proteção de rotas.",
          },
          {
            title: "9. Projeto: E-commerce App",
            duration: "180min",
            completed: false,
            content:
              "Projeto completo de e-commerce! Integre todos os conceitos criando uma loja online com catálogo de produtos, carrinho de compras, filtros e checkout. Uma aplicação profissional para seu portfólio.",
          },
        ],
      },
      {
        id: "nodejs",
        title: "Node.js & Express",
        description: "Desenvolva APIs e servidores com JavaScript",
        duration: "5 semanas",
        lessons: 30,
        progress: 0,
        image: "/nodejs-server-backend-development.png",
        topics: ["HTTP", "REST APIs", "Middleware", "Database"],
        detailedLessons: [
          {
            title: "1. Introdução ao Node.js",
            duration: "50min",
            completed: false,
            content:
              "Descubra o Node.js e como JavaScript conquistou o backend. Aprenda sobre o V8 engine, event loop, módulos e como configurar seu ambiente de desenvolvimento Node.js.",
          },
          {
            title: "2. NPM e Gerenciamento de Pacotes",
            duration: "45min",
            completed: false,
            content:
              "Domine o NPM para gerenciar dependências. Aprenda sobre package.json, versionamento semântico, scripts NPM e como publicar seus próprios pacotes.",
          },
          {
            title: "3. Express.js Básico",
            duration: "65min",
            completed: false,
            content:
              "Introdução ao framework Express.js. Aprenda a criar servidores web, definir rotas básicas, servir arquivos estáticos e entender a arquitetura do Express.",
          },
          {
            title: "4. Rotas e Middleware",
            duration: "70min",
            completed: false,
            content:
              "Aprofunde-se em roteamento e middleware. Aprenda sobre parâmetros de rota, query strings, middleware personalizado e como estruturar aplicações Express maiores.",
          },
          {
            title: "5. REST API Design",
            duration: "80min",
            completed: false,
            content:
              "Crie APIs RESTful profissionais. Aprenda sobre métodos HTTP, códigos de status, estruturação de endpoints e boas práticas para design de APIs.",
          },
          {
            title: "6. Autenticação JWT",
            duration: "90min",
            completed: false,
            content:
              "Implemente autenticação segura com JWT. Aprenda sobre tokens, middleware de autenticação, proteção de rotas e gerenciamento de sessões.",
          },
          {
            title: "7. Integração com Banco de Dados",
            duration: "85min",
            completed: false,
            content:
              "Conecte sua API com bancos de dados. Aprenda sobre ORMs, queries, relacionamentos e como estruturar a camada de dados da sua aplicação.",
          },
          {
            title: "8. Projeto: API de Blog",
            duration: "160min",
            completed: false,
            content:
              "Projeto completo de API para blog! Crie endpoints para posts, comentários, usuários, com autenticação, validação e documentação. Uma API profissional para seu portfólio.",
          },
        ],
      },
      {
        id: "database",
        title: "Banco de Dados",
        description: "Aprenda SQL e NoSQL para gerenciar dados",
        duration: "4 semanas",
        lessons: 24,
        progress: 0,
        image: "/database-sql-programming.png",
        topics: ["SQL", "MongoDB", "Relacionamentos", "Queries"],
        detailedLessons: [
          {
            title: "1. Introdução a Bancos de Dados",
            duration: "55min",
            completed: false,
            content:
              "Fundamentos de bancos de dados relacionais e não-relacionais. Aprenda sobre ACID, normalização, quando usar SQL vs NoSQL e como escolher o banco certo para seu projeto.",
          },
          {
            title: "2. SQL Básico: SELECT, INSERT, UPDATE",
            duration: "70min",
            completed: false,
            content:
              "Domine os comandos SQL fundamentais. Aprenda a consultar, inserir, atualizar e deletar dados. Pratique com datasets reais e entenda a sintaxe SQL padrão.",
          },
          {
            title: "3. Relacionamentos e JOINs",
            duration: "80min",
            completed: false,
            content:
              "Trabalhe com relacionamentos entre tabelas. Aprenda sobre chaves primárias, estrangeiras, diferentes tipos de JOIN e como modelar dados relacionais eficientemente.",
          },
          {
            title: "4. Índices e Performance",
            duration: "65min",
            completed: false,
            content:
              "Otimize a performance do banco de dados. Aprenda sobre índices, planos de execução, análise de queries e técnicas para melhorar a velocidade das consultas.",
          },
          {
            title: "5. MongoDB e NoSQL",
            duration: "75min",
            completed: false,
            content:
              "Explore bancos NoSQL com MongoDB. Aprenda sobre documentos, coleções, queries NoSQL e quando escolher MongoDB sobre bancos relacionais.",
          },
          {
            title: "6. Mongoose ODM",
            duration: "70min",
            completed: false,
            content:
              "Integre MongoDB com Node.js usando Mongoose. Aprenda sobre schemas, models, validação e como estruturar dados NoSQL em aplicações JavaScript.",
          },
          {
            title: "7. Projeto: Sistema de Usuários",
            duration: "140min",
            completed: false,
            content:
              "Projeto prático integrando SQL e NoSQL! Crie um sistema completo de usuários com perfis, relacionamentos e diferentes tipos de dados. Perfeito para entender bancos de dados na prática.",
          },
        ],
      },
    ],
    avancado: [
      {
        id: "arquitetura",
        title: "Arquitetura de Software",
        description: "Padrões e práticas para sistemas escaláveis",
        duration: "8 semanas",
        lessons: 48,
        progress: 0,
        image: "/software-architecture-design-patterns.png",
        topics: ["Design Patterns", "SOLID", "Microservices", "Clean Code"],
        detailedLessons: [
          {
            title: "1. Princípios SOLID",
            duration: "90min",
            completed: false,
            content:
              "Domine os 5 princípios SOLID para código limpo e manutenível. Aprenda sobre Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation e Dependency Inversion com exemplos práticos.",
          },
          {
            title: "2. Design Patterns: Singleton, Factory",
            duration: "85min",
            completed: false,
            content:
              "Explore padrões de criação fundamentais. Aprenda quando e como usar Singleton e Factory patterns, suas vantagens, desvantagens e implementações em diferentes linguagens.",
          },
          {
            title: "3. Observer e Strategy Patterns",
            duration: "80min",
            completed: false,
            content:
              "Padrões comportamentais essenciais. Aprenda sobre Observer para comunicação entre objetos e Strategy para algoritmos intercambiáveis, com casos de uso reais.",
          },
          {
            title: "4. Clean Architecture",
            duration: "95min",
            completed: false,
            content:
              "Arquitetura limpa e independente de frameworks. Aprenda sobre camadas, inversão de dependências, casos de uso e como criar sistemas testáveis e flexíveis.",
          },
          {
            title: "5. Microservices Architecture",
            duration: "100min",
            completed: false,
            content:
              "Arquitetura de microserviços para sistemas distribuídos. Aprenda sobre decomposição de serviços, comunicação entre serviços, gerenciamento de dados e desafios de sistemas distribuídos.",
          },
          {
            title: "6. Event-Driven Architecture",
            duration: "90min",
            completed: false,
            content:
              "Arquiteturas orientadas a eventos. Aprenda sobre event sourcing, CQRS, message brokers e como criar sistemas reativos e escaláveis.",
          },
          {
            title: "7. Domain-Driven Design",
            duration: "105min",
            completed: false,
            content:
              "DDD para sistemas complexos. Aprenda sobre bounded contexts, agregados, entidades, value objects e como modelar domínios complexos de negócio.",
          },
          {
            title: "8. Projeto: Sistema Distribuído",
            duration: "240min",
            completed: false,
            content:
              "Projeto final integrando todos os conceitos! Crie um sistema distribuído completo com microserviços, eventos, padrões de design e arquitetura limpa. Um projeto de nível sênior para seu portfólio.",
          },
        ],
      },
      {
        id: "devops",
        title: "DevOps & Cloud",
        description: "Deploy, monitoramento e infraestrutura moderna",
        duration: "6 semanas",
        lessons: 36,
        progress: 0,
        image: "/devops-cloud-computing-aws.png",
        topics: ["Docker", "AWS", "CI/CD", "Kubernetes"],
        detailedLessons: [
          {
            title: "1. Introdução ao DevOps",
            duration: "60min",
            completed: false,
            content:
              "Fundamentos da cultura DevOps. Aprenda sobre integração contínua, entrega contínua, automação e como DevOps transforma o desenvolvimento e operações de software.",
          },
          {
            title: "2. Docker e Containerização",
            duration: "85min",
            completed: false,
            content:
              "Domine containers com Docker. Aprenda sobre imagens, containers, Dockerfile, volumes e como containerizar aplicações para ambientes consistentes.",
          },
          {
            title: "3. Docker Compose",
            duration: "70min",
            completed: false,
            content:
              "Orquestre múltiplos containers com Docker Compose. Aprenda a definir aplicações multi-container, redes, volumes e ambientes de desenvolvimento completos.",
          },
          {
            title: "4. AWS Básico: EC2, S3",
            duration: "90min",
            completed: false,
            content:
              "Introdução à AWS. Aprenda sobre computação em nuvem, instâncias EC2, armazenamento S3 e os fundamentos da infraestrutura como serviço.",
          },
          {
            title: "5. CI/CD com GitHub Actions",
            duration: "95min",
            completed: false,
            content:
              "Automatize deploys com CI/CD. Aprenda sobre pipelines, testes automatizados, deploy contínuo e como configurar workflows eficientes com GitHub Actions.",
          },
          {
            title: "6. Kubernetes Fundamentals",
            duration: "100min",
            completed: false,
            content:
              "Orquestração de containers com Kubernetes. Aprenda sobre pods, services, deployments e como gerenciar aplicações containerizadas em escala.",
          },
          {
            title: "7. Monitoramento e Logs",
            duration: "80min",
            completed: false,
            content:
              "Monitore aplicações em produção. Aprenda sobre métricas, logs, alertas e ferramentas para observabilidade de sistemas distribuídos.",
          },
          {
            title: "8. Projeto: Deploy Completo",
            duration: "180min",
            completed: false,
            content:
              "Projeto final de DevOps! Configure um pipeline completo de CI/CD, deploy em cloud, monitoramento e automação. Uma infraestrutura profissional para seu portfólio.",
          },
        ],
      },
      {
        id: "machine-learning",
        title: "Machine Learning",
        description: "Introdução à inteligência artificial e ML",
        duration: "10 semanas",
        lessons: 60,
        progress: 0,
        image: "/machine-learning-ai-programming.png",
        topics: ["Python", "TensorFlow", "Algoritmos", "Data Science"],
        detailedLessons: [
          {
            title: "1. Python para Data Science",
            duration: "75min",
            completed: false,
            content:
              "Python aplicado à ciência de dados. Aprenda sobre Jupyter notebooks, ambiente Anaconda e as bibliotecas essenciais para análise de dados e machine learning.",
          },
          {
            title: "2. NumPy e Pandas",
            duration: "85min",
            completed: false,
            content:
              "Manipulação de dados com NumPy e Pandas. Aprenda sobre arrays multidimensionais, DataFrames, limpeza de dados e análise exploratória.",
          },
          {
            title: "3. Matplotlib e Visualização",
            duration: "70min",
            completed: false,
            content:
              "Visualização de dados com Matplotlib e Seaborn. Aprenda a criar gráficos informativos, dashboards e como contar histórias com dados através de visualizações.",
          },
          {
            title: "4. Algoritmos de ML Supervisionado",
            duration: "95min",
            completed: false,
            content:
              "Fundamentos do aprendizado supervisionado. Aprenda sobre classificação, regressão, overfitting, underfitting e como avaliar modelos de machine learning.",
          },
          {
            title: "5. Regressão Linear e Logística",
            duration: "90min",
            completed: false,
            content:
              "Algoritmos fundamentais de ML. Aprenda sobre regressão linear, logística, métricas de avaliação e como implementar esses algoritmos do zero.",
          },
          {
            title: "6. Árvores de Decisão e Random Forest",
            duration: "85min",
            completed: false,
            content:
              "Algoritmos baseados em árvores. Aprenda sobre árvores de decisão, random forest, feature importance e como lidar com dados categóricos.",
          },
          {
            title: "7. Redes Neurais com TensorFlow",
            duration: "110min",
            completed: false,
            content:
              "Introdução às redes neurais. Aprenda sobre perceptrons, backpropagation, TensorFlow/Keras e como treinar redes neurais para problemas reais.",
          },
          {
            title: "8. Deep Learning Básico",
            duration: "105min",
            completed: false,
            content:
              "Fundamentos do deep learning. Aprenda sobre redes neurais profundas, CNNs para imagens, RNNs para sequências e transfer learning.",
          },
          {
            title: "9. Projeto: Classificador de Imagens",
            duration: "200min",
            completed: false,
            content:
              "Projeto final de ML! Crie um classificador de imagens completo usando deep learning, desde a coleta de dados até o deploy do modelo. Um projeto impressionante para seu portfólio.",
          },
        ],
      },
    ],
  }

  const stats = [
    { icon: Users, label: "Estudantes", value: "50,000+" },
    { icon: BookOpen, label: "Cursos", value: "150+" },
    { icon: Trophy, label: "Certificados", value: "25,000+" },
    { icon: Star, label: "Avaliação", value: "4.9/5" },
  ]

  const toggleCourseExpansion = (courseId: string) => {
    setExpandedCourse(expandedCourse === courseId ? null : courseId)
  }

  const startCourse = (courseId: string) => {
    setCurrentCourse(courseId)
    setCurrentLessonIndex(0)
    // Initialize completed lessons for this course if not exists
    if (!completedLessons[courseId]) {
      setCompletedLessons((prev) => ({
        ...prev,
        [courseId]: new Array(getCourseById(courseId)?.detailedLessons.length || 0).fill(false),
      }))
    }
  }

  const getCourseById = (courseId: string) => {
    for (const level of Object.values(courses)) {
      const course = level.find((c) => c.id === courseId)
      if (course) return course
    }
    return null
  }

  const getCurrentCourse = () => {
    return currentCourse ? getCourseById(currentCourse) : null
  }

  const completeLesson = () => {
    if (currentCourse) {
      setCompletedLessons((prev) => ({
        ...prev,
        [currentCourse]:
          prev[currentCourse]?.map((completed, index) => (index === currentLessonIndex ? true : completed)) || [],
      }))
    }
  }

  const nextLesson = () => {
    const course = getCurrentCourse()
    if (course && currentLessonIndex < course.detailedLessons.length - 1) {
      completeLesson()
      setCurrentLessonIndex(currentLessonIndex + 1)
    }
  }

  const previousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1)
    }
  }

  const backToCourses = () => {
    setCurrentCourse(null)
    setCurrentLessonIndex(0)
  }

  if (currentCourse) {
    const course = getCurrentCourse()
    if (!course) return null

    const currentLesson = course.detailedLessons[currentLessonIndex]
    const isCompleted = completedLessons[currentCourse]?.[currentLessonIndex] || false
    const progress = ((currentLessonIndex + (isCompleted ? 1 : 0)) / course.detailedLessons.length) * 100

    return (
      <div className="min-h-screen bg-background">
        {/* Lesson Header */}
        <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={backToCourses}
                  className="text-primary-foreground hover:bg-primary-foreground/20"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar aos Cursos
                </Button>
                <div>
                  <h1 className="text-xl font-bold">{course.title}</h1>
                  <p className="text-sm opacity-90">
                    Aula {currentLessonIndex + 1} de {course.detailedLessons.length}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm">
                  <span className="opacity-90">Progresso: </span>
                  <span className="font-semibold">{Math.round(progress)}%</span>
                </div>
                <div className="w-32">
                  <Progress value={progress} className="h-2" />
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Lesson Content */}
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-card-foreground">{currentLesson.title}</CardTitle>
                    <CardDescription className="flex items-center mt-2">
                      <Clock className="h-4 w-4 mr-2" />
                      {currentLesson.duration}
                      {isCompleted && (
                        <Badge className="ml-4 bg-green-500">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Concluída
                        </Badge>
                      )}
                    </CardDescription>
                  </div>
                  <PlayCircle className="h-12 w-12 text-accent" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose prose-lg max-w-none text-card-foreground">
                  <p className="text-lg leading-relaxed">{currentLesson.content}</p>
                </div>

                {currentLesson.videoUrl && (
                  <div className="mt-8">
                    <div className="aspect-video bg-black rounded-lg overflow-hidden">
                      <iframe
                        src={currentLesson.videoUrl}
                        title={currentLesson.title}
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                )}

                {/* Lesson Navigation */}
                <div className="flex justify-between items-center mt-8 pt-6 border-t">
                  <Button variant="outline" onClick={previousLesson} disabled={currentLessonIndex === 0}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Aula Anterior
                  </Button>

                  <div className="flex space-x-4">
                    {!isCompleted && (
                      <Button onClick={completeLesson} variant="outline">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Marcar como Concluída
                      </Button>
                    )}

                    <Button onClick={nextLesson} disabled={currentLessonIndex === course.detailedLessons.length - 1}>
                      Próxima Aula
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Course Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Progresso do Curso</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {course.detailedLessons.map((lesson, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                        index === currentLessonIndex
                          ? "bg-accent/20 border border-accent"
                          : "bg-muted/50 hover:bg-muted"
                      }`}
                      onClick={() => setCurrentLessonIndex(index)}
                    >
                      <div className="flex items-center space-x-3">
                        <CheckCircle
                          className={`h-5 w-5 ${
                            completedLessons[currentCourse]?.[index] ? "text-green-500" : "text-muted-foreground"
                          }`}
                        />
                        <span
                          className={`${index === currentLessonIndex ? "font-semibold text-accent" : "text-card-foreground"}`}
                        >
                          {lesson.title}
                        </span>
                      </div>
                      <Badge variant="outline">{lesson.duration}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">P</span>
                </div>
              </div>
              <h1 className="text-2xl font-bold">ProMaster</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#cursos" className="hover:text-accent transition-colors">
                Cursos
              </a>
              <a href="#sobre" className="hover:text-accent transition-colors">
                Sobre
              </a>
              <a href="#contato" className="hover:text-accent transition-colors">
                Contato
              </a>
              {user ? (
                <UserMenu />
              ) : (
                <div className="flex items-center space-x-2">
                  <Link href="/login">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary-foreground hover:bg-primary-foreground/20"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button variant="secondary" size="sm">
                      Cadastrar
                    </Button>
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-card to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-5xl font-bold text-card-foreground mb-6">
              Domine a Programação
              <span className="text-accent block">do Básico ao Avançado</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transforme sua carreira com nossos cursos práticos e projetos reais. Aprenda no seu ritmo com conteúdo
              atualizado e suporte especializado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="animate-pulse-glow">
                <Play className="mr-2 h-5 w-5" />
                Começar Agora
              </Button>
              <Button variant="outline" size="lg">
                <Download className="mr-2 h-5 w-5" />
                Download Gratuito
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-slide-in-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <stat.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <div className="text-3xl font-bold text-card-foreground">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Levels */}
      <section id="cursos" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-card-foreground mb-4">Escolha Seu Nível</h3>
            <p className="text-xl text-muted-foreground">
              Trilhas de aprendizado estruturadas para cada etapa da sua jornada
            </p>
          </div>

          {/* Level Selector */}
          <div className="flex justify-center mb-12">
            <div className="flex bg-muted rounded-lg p-1">
              {["iniciante", "intermediario", "avancado"].map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-6 py-3 rounded-md font-medium transition-all ${
                    selectedLevel === level
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {level === "iniciante" && "Iniciante"}
                  {level === "intermediario" && "Intermediário"}
                  {level === "avancado" && "Avançado"}
                </button>
              ))}
            </div>
          </div>

          {/* Course Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses[selectedLevel as keyof typeof courses].map((course, index) => (
              <Card key={index} className="hover-scale overflow-hidden">
                <div className="relative">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-accent">{course.lessons} aulas</Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-card-foreground">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {course.duration}
                      </div>
                      <div className="flex items-center">
                        <BookOpen className="h-4 w-4 mr-1" />
                        {course.lessons} aulas
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progresso</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {course.topics.map((topic, topicIndex) => (
                        <Badge key={topicIndex} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      className="w-full mb-2 bg-transparent"
                      onClick={() => toggleCourseExpansion(course.id)}
                    >
                      {expandedCourse === course.id ? (
                        <>
                          Ocultar Aulas <ChevronUp className="ml-2 h-4 w-4" />
                        </>
                      ) : (
                        <>
                          Ver Todas as Aulas <ChevronDown className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>

                    {expandedCourse === course.id && (
                      <div className="space-y-2 border-t pt-4">
                        <h5 className="font-semibold text-sm text-card-foreground mb-3">Conteúdo do Curso:</h5>
                        {course.detailedLessons.map((lesson, lessonIndex) => (
                          <div
                            key={lessonIndex}
                            className="flex items-center justify-between p-2 bg-muted/50 rounded-md"
                            onClick={() => setActiveLesson(lesson)}
                          >
                            <div className="flex items-center space-x-2">
                              <CheckCircle
                                className={`h-4 w-4 ${lesson.completed ? "text-accent" : "text-muted-foreground"}`}
                              />
                              <span className="text-sm text-card-foreground">{lesson.title}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {lesson.duration}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    )}

                    <Button
                      className="w-full"
                      variant={course.progress > 0 ? "outline" : "default"}
                      onClick={() => startCourse(course.id)}
                    >
                      {course.progress > 0 ? "Continuar Curso" : "Começar Aula"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-card-foreground mb-4">Por que Escolher a ProMaster?</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="h-8 w-8 text-accent" />
              </div>
              <h4 className="text-xl font-semibold text-card-foreground mb-2">Projetos Práticos</h4>
              <p className="text-muted-foreground">
                Aprenda construindo projetos reais que você pode adicionar ao seu portfólio
              </p>
            </div>

            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h4 className="text-xl font-semibold text-card-foreground mb-2">Comunidade Ativa</h4>
              <p className="text-muted-foreground">
                Conecte-se com outros desenvolvedores e receba suporte da comunidade
              </p>
            </div>

            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-accent" />
              </div>
              <h4 className="text-xl font-semibold text-card-foreground mb-2">Certificação</h4>
              <p className="text-muted-foreground">
                Receba certificados reconhecidos pelo mercado ao completar os cursos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold mb-4">Pronto para Começar?</h3>
          <p className="text-xl mb-8 opacity-90">
            Junte-se a milhares de desenvolvedores que já transformaram suas carreiras
          </p>
          <Button size="lg" variant="secondary" className="animate-pulse-glow">
            <CheckCircle className="mr-2 h-5 w-5" />
            Inscrever-se Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative">
                  <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                    <Code className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">P</span>
                  </div>
                </div>
                <span className="text-lg font-bold">ProMaster</span>
              </div>
              <p className="text-muted-foreground mb-4">Transformando vidas através da educação em programação</p>
              <div className="space-y-2">
                <p className="text-muted-foreground flex items-center">
                  <span className="font-semibold mr-2">📞 Telefone:</span>
                  <a href="tel:+5527988431538" className="text-accent hover:underline">
                    (27) 98843-1538
                  </a>
                </p>
                <p className="text-muted-foreground">
                  <span className="font-semibold">📧 Email:</span> contato@promaster.com.br
                </p>
              </div>
            </div>

            <div>
              <h5 className="font-semibold mb-4">Cursos</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>Iniciante</li>
                <li>Intermediário</li>
                <li>Avançado</li>
                <li>Especialização</li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold mb-4">Suporte</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>Central de Ajuda</li>
                <li>Comunidade</li>
                <li>Contato</li>
                <li>FAQ</li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold mb-4">Empresa</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>Sobre Nós</li>
                <li>Carreiras</li>
                <li>Blog</li>
                <li>Termos de Uso</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 ProMaster. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {activeLesson && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">{activeLesson.title}</h2>
                <button onClick={() => setActiveLesson(null)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {activeLesson.videoUrl && (
                <div className="mb-6">
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <iframe
                      src={activeLesson.videoUrl}
                      title={activeLesson.title}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {activeLesson.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Play className="w-4 h-4" />
                    Aula Interativa
                  </span>
                </div>
                <p className="text-gray-300 leading-relaxed">{activeLesson.content}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
