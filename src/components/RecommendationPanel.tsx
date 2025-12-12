import React from 'react';
import { motion } from 'framer-motion';

interface RecommendationPanelProps {
  recommendation: string;
  confidence: number;
  reasoning: string[];
  delay?: number;
}

const RecommendationPanel: React.FC<RecommendationPanelProps> = ({
  recommendation,
  confidence,
  reasoning,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-gradient-to-br from-[#002D62] to-[#004080] rounded-xl shadow-xl p-6 md:p-8 text-white"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-[#00AEEF] rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold">Recommandation IA</h3>
            <p className="text-sm text-blue-200">Analyse intelligente</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-[#00AEEF]">{confidence}%</div>
          <div className="text-xs text-blue-200">Confiance</div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.2 }}
        className="bg-white/10 rounded-lg p-4 mb-6"
      >
        <p className="text-lg font-semibold mb-2">Option recommandée :</p>
        <p className="text-xl font-bold text-[#00AEEF]">{recommendation}</p>
      </motion.div>

      <div>
        <h4 className="font-semibold mb-3">Raisons principales :</h4>
        <ul className="space-y-2">
          {reasoning.map((reason, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.3 + index * 0.1 }}
              className="flex items-start space-x-2"
            >
              <span className="text-[#00AEEF] mt-1">•</span>
              <span className="text-sm text-blue-100">{reason}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-6 w-full bg-[#00AEEF] hover:bg-[#0099d6] text-white font-semibold py-3 rounded-lg transition-colors duration-200"
      >
        Voir l'analyse détaillée
      </motion.button>
    </motion.div>
  );
};

export default RecommendationPanel;
