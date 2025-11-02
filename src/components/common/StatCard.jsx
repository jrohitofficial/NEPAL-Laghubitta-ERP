import React from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import './StatCard.css';

const StatCard = ({ 
  title, 
  value, 
  icon: Icon, 
  trend = null, 
  trendLabel = '', 
  color = 'primary' 
}) => {
  const isPositiveTrend = trend && trend > 0;
  const isNegativeTrend = trend && trend < 0;

  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-card-content">
        <div className="stat-card-header">
          <span className="stat-card-title">{title}</span>
          {Icon && (
            <div className="stat-card-icon">
              <Icon />
            </div>
          )}
        </div>
        
        <div className="stat-card-value">{value}</div>
        
        {trend !== null && (
          <div className={`stat-card-trend ${isPositiveTrend ? 'positive' : isNegativeTrend ? 'negative' : 'neutral'}`}>
            {isPositiveTrend && <FiTrendingUp />}
            {isNegativeTrend && <FiTrendingDown />}
            <span>
              {Math.abs(trend)}% {trendLabel}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
