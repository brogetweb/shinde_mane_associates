
import { useEffect, useState } from 'react';

import {
  FileText,
  CheckCircle,
  Clock,
  Layers,
} from 'lucide-react';

import { getDashboardStats } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    drafts: 0,
    sections: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error('Dashboard error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: 'Total Content',
      value: stats.total,
      icon: FileText,
      className: 'stat-blue',
    },
    {
      title: 'Published',
      value: stats.published,
      icon: CheckCircle,
      className: 'stat-green',
    },
    {
      title: 'Drafts',
      value: stats.drafts,
      icon: Clock,
      className: 'stat-orange',
    },
    {
      title: 'Sections',
      value: stats.sections?.length || 0,
      icon: Layers,
      className: 'stat-purple',
    },
  ];

  return (
    <div>

      <div className="welcome-banner">
        <div>
          <span>ADMINISTRATION PANEL</span>
          <h2>Welcome to your website dashboard</h2>
          <p>
            Manage your website content from one place.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="stat-card" key={card.title}>
              <div className={`stat-icon ${card.className}`}>
                <Icon size={23} />
              </div>

              <div>
                <p>{card.title}</p>
                <h2>{loading ? '...' : card.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-info">
        <h3>Content Management</h3>
        <p>
          Select a section from the sidebar to add, edit,
          publish or remove website content.
        </p>
      </div>

    </div>
  );
}
