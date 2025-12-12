import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';
import DecisionCard from '../components/DecisionCard';
import Chart from '../components/Chart';
import RecommendationPanel from '../components/RecommendationPanel';

const Dashboard: React.FC = () => {
  const [stats] = useState({
    totalDecisions: 24,
    activeDecisions: 8,
    completedDecisions: 16,
    avgConfidence: 87,
  });

  const [decisions] = useState([
    {
      id: '1',
      title: 'Choix du nouveau système CRM',
      description: 'Évaluation de 5 solutions CRM pour améliorer la gestion de la relation client et optimiser les processus commerciaux.',
      status: 'active' as const,
      optionsCount: 5,
      criteriaCount: 12,
      createdAt: 'Il y a 2 jours',
    },
    {
      id: '2',
      title: 'Sélection du fournisseur cloud',
      description: 'Comparaison de solutions cloud pour la migration de l\'infrastructure IT avec focus sur sécurité et coûts.',
      status: 'active' as const,
      optionsCount: 4,
      criteriaCount: 8,
      createdAt: 'Il y a 5 jours',
    },
    {
      id: '3',
      title: 'Stratégie de recrutement Q1',
      description: 'Définition des priorités de recrutement pour le premier trimestre avec analyse des besoins par département.',
      status: 'completed' as const,
      optionsCount: 6,
      criteriaCount: 10,
      createdAt: 'Il y a 1 semaine',
    },
    {
      id: '4',
      title: 'Investissement marketing digital',
      description: 'Allocation du budget marketing entre différents canaux pour maximiser le ROI et la visibilité.',
      status: 'pending' as const,
      optionsCount: 7,
      criteriaCount: 9,
      createdAt: 'Il y a 3 jours',
    },
  ]);

  const [chartData] = useState([
    { label: 'Performance', value: 92, color: 'bg-gradient-to-r from-[#00AEEF] to-[#002D62]' },
    { label: 'Coût', value: 78, color: 'bg-gradient-to-r from-[#00AEEF] to-[#002D62]' },
    { label: 'Risque', value: 65, color: 'bg-gradient-to-r from-[#00AEEF] to-[#002D62]' },
    { label: 'Innovation', value: 88, color: 'bg-gradient-to-r from-[#00AEEF] to-[#002D62]' },
    { label: 'Scalabilité', value: 85, color: 'bg-gradient-to-r from-[#00AEEF] to-[#002D62]' },
  ]);

  const [trendData] = useState([
    { label: 'Jan', value: 65 },
    { label: 'Fév', value: 72 },
    { label: 'Mar', value: 78 },
    { label: 'Avr', value: 82 },
    { label: 'Mai', value: 87 },
    { label: 'Juin', value: 92 },
  ]);

  const [recommendation] = useState({
    recommendation: 'Solution CRM Pro',
    confidence: 92,
    reasoning: [
      'Meilleur rapport qualité-prix sur 12 critères évalués',
      'Intégration native avec les outils existants',
      'Support client réactif et documentation complète',
      'Évolutivité adaptée à la croissance prévue',
    ],
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="pt-20 md:pt-24">
        <section id="dashboard" className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 md:mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
              Tableau de bord
            </h1>
            <p className="text-gray-600 text-lg md:text-xl">
              Vue d'ensemble de vos décisions et analyses intelligentes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
            <StatsCard
              title="Décisions totales"
              value={stats.totalDecisions}
              change="+12%"
              delay={0.1}
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              }
            />
            <StatsCard
              title="Décisions actives"
              value={stats.activeDecisions}
              change="+3"
              delay={0.2}
              gradient="from-green-500 to-emerald-600"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatsCard
              title="Décisions terminées"
              value={stats.completedDecisions}
              change="+8"
              delay={0.3}
              gradient="from-blue-500 to-indigo-600"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              }
            />
            <StatsCard
              title="Confiance moyenne"
              value={`${stats.avgConfidence}%`}
              change="+5%"
              delay={0.4}
              gradient="from-purple-500 to-pink-600"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
            <div className="lg:col-span-2">
              <Chart
                data={chartData}
                type="bar"
                title="Évaluation par critère"
                delay={0.5}
              />
            </div>
            <div>
              <Chart
                data={trendData}
                type="line"
                title="Évolution de la confiance"
                delay={0.6}
              />
            </div>
          </div>
        </section>

        <section id="decisions" className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-2">
                  Mes décisions
                </h2>
                <p className="text-gray-600">
                  Gérez et suivez toutes vos décisions en cours
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 sm:mt-0 px-6 py-3 bg-gradient-to-r from-[#00AEEF] to-[#002D62] text-white font-semibold rounded-lg hover:shadow-lg transition-shadow duration-200"
              >
                + Nouvelle décision
              </motion.button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {decisions.map((decision, index) => (
                <DecisionCard
                  key={decision.id}
                  {...decision}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </motion.div>
        </section>

        <section id="recommendations" className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-2">
              Recommandations IA
            </h2>
            <p className="text-gray-600">
              Analyses intelligentes basées sur vos critères et contraintes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <RecommendationPanel
              recommendation={recommendation.recommendation}
              confidence={recommendation.confidence}
              reasoning={recommendation.reasoning}
              delay={0.2}
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-100"
            >
              <h3 className="text-xl font-bold text-[#002D62] mb-6">
                Analyse comparative
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'Solution CRM Pro', score: 92, color: 'bg-green-500' },
                  { name: 'CRM Enterprise', score: 78, color: 'bg-blue-500' },
                  { name: 'Cloud CRM', score: 65, color: 'bg-yellow-500' },
                  { name: 'CRM Starter', score: 58, color: 'bg-orange-500' },
                ].map((item, index) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">{item.name}</span>
                      <span className="text-sm font-bold text-[#002D62]">{item.score}%</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.score}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.4 + index * 0.1 }}
                        className={`h-full ${item.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="analyses" className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 bg-gradient-to-br from-[#002D62] to-[#004080]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Insights et analyses avancées
            </h2>
            <p className="text-blue-200 text-lg">
              Découvrez les tendances et patterns dans vos décisions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: 'Tendances mensuelles',
                value: '+15%',
                description: 'Augmentation de la confiance moyenne',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ),
              },
              {
                title: 'Critères les plus utilisés',
                value: '12',
                description: 'Performance, Coût, Risque',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
              },
              {
                title: 'Taux de satisfaction',
                value: '94%',
                description: 'Décisions suivies avec succès',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white border border-white/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#00AEEF] rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-3xl font-bold">{item.value}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-blue-200">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
