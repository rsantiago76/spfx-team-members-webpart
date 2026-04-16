import * as React from 'react';
import styles from './TeamMembers.module.scss';
import type { ITeamMembersProps } from './ITeamMembersProps';

interface ITeamMember {
  name: string;
  role: string;
  department: string;
  email: string;
  initials: string;
  color: string;
}

const teamMembers: ITeamMember[] = [
  { name: 'Richard Santiago', role: 'SharePoint Developer', department: 'IT', email: 'richard@devtechsolutions.com', initials: 'RS', color: '#0078d4' },
  { name: 'Maria Lopez', role: 'Power Platform Lead', department: 'IT', email: 'maria@devtechsolutions.com', initials: 'ML', color: '#107c10' },
  { name: 'James Carter', role: 'M365 Architect', department: 'Engineering', email: 'james@devtechsolutions.com', initials: 'JC', color: '#8764b8' },
  { name: 'Sarah Kim', role: 'Business Analyst', department: 'Operations', email: 'sarah@devtechsolutions.com', initials: 'SK', color: '#d83b01' },
];

export default class TeamMembers extends React.Component<ITeamMembersProps, {}> {
  public render(): React.ReactElement<ITeamMembersProps> {
    return (
      <section className={styles.teamMembers}>
        <h2 className={styles.title}>Our Team</h2>
        <div className={styles.grid}>
          {teamMembers.map((member, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.avatar} style={{ backgroundColor: member.color }}>
                {member.initials}
              </div>
              <div className={styles.info}>
                <div className={styles.name}>{member.name}</div>
                <div className={styles.role}>{member.role}</div>
                <div className={styles.department}>{member.department}</div>
                <a className={styles.email} href={`mailto:${member.email}`}>{member.email}</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
}