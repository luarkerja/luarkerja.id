import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

interface PlaceholderProps {
  titleKey: string;
}

const PlaceholderPage: React.FC<PlaceholderProps> = ({ titleKey }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center h-screen w-full text-center"
    >
      <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-brand-text">
        {t(`pages.${titleKey}`)}
      </h1>
      <p className="text-xl text-brand-text-muted">{t('pages.placeholder')}</p>
    </motion.div>
  );
};

export default PlaceholderPage;
