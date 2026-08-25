import { Card, LinkButton, StatusBadge } from "../../components/ui";
import {
  MessagesIcon,
  MyChartIcon,
  PatientsIcon,
  PrescriptionsIcon,
  ActivityIcon,
  BillingIcon,
  CalendarIcon,
} from "../../components/layout/PortalIcons";
import {
  doseSpotInbox,
  doseSpotStatusLabels,
  doseSpotStatusTone,
  providerActivity,
  providerGates,
  providerGatesCheckedLabel,
  providerMessages,
  providerMetricTiles,
  providerSessionFixture,
  rosterHealth,
} from "../../lib/providerFixtures";
import { providerRoutes } from "../../lib/routes";

const metricIcons: Record<string, () => React.ReactNode> = {
  "metric-captured": BillingIcon,
  "metric-labs": MyChartIcon,
  "metric-messages": MessagesIcon,
  "metric-patients": PatientsIcon,
  "metric-requests": ActivityIcon,
  "metric-rx": PrescriptionsIcon,
};

function CheckGlyph() {
  return (
    <svg aria-hidden="true" fill="none" height={16} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={16}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ChevronGlyph() {
  return (
    <svg aria-hidden="true" fill="none" height={16} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24" width={16}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function ProviderDashboardPage() {
  return (
    <section aria-labelledby="provider-dashboard-title" className="provider-page">
      <div className="provider-page__header">
        <div className="provider-page__header-copy">
          <p className="provider-page__eyebrow">Wednesday, 26 August</p>
          <h2 id="provider-dashboard-title">Good Morning, {providerSessionFixture.greetingName}</h2>
          <p>
            Seven requests waiting across {providerSessionFixture.states} · two open longer than a day
          </p>
        </div>
      </div>

      <div className="provider-gates" aria-label="Practice gates">
        {providerGates.map((gate) => (
          <span className="provider-gates__chip" key={gate.id}>
            <CheckGlyph />
            {gate.label}
          </span>
        ))}
        <span className="provider-gates__meta">
          {providerGatesCheckedLabel} · <a href={providerRoutes.overview}>re-check</a>
        </span>
      </div>

      <div className="provider-metrics">
        {providerMetricTiles.map((tile) => {
          const Icon = metricIcons[tile.id];

          return (
            <a className="provider-metric" href={tile.href} key={tile.id}>
              <span className="provider-metric__top">
                <span className="provider-metric__label">
                  {Icon ? <Icon /> : null}
                  {tile.label}
                </span>
                <span aria-hidden="true" className="provider-metric__chevron"><ChevronGlyph /></span>
              </span>
              <strong>{tile.value}</strong>
              <span>{tile.sub}</span>
            </a>
          );
        })}
      </div>

      <div className="provider-dashboard__grid">
        <div className="provider-dashboard__column">
          <Card>
            <div className="patient-action-card__header">
              <div>
                <h2>DoseSpot Inbox</h2>
                <p className="patient-page__meta">
                  Mirrored from DoseSpot, which stays the source of truth for prescribing.
                </p>
              </div>
              <LinkButton href={providerRoutes.prescriptions} variant="secondary">
                Open DoseSpot
              </LinkButton>
            </div>
            {doseSpotInbox.map((row) => (
              <div className="dosespot-inbox__row" key={row.id}>
                <strong>{row.patient}</strong>
                <span>{row.medication}</span>
                <StatusBadge tone={doseSpotStatusTone[row.status]}>
                  {doseSpotStatusLabels[row.status]}
                </StatusBadge>
                <span className="dosespot-inbox__age">{row.age}</span>
              </div>
            ))}
            <p className="dosespot-inbox__note">
              A transmission error means the pharmacy rejected the message. Reopen it in DoseSpot to resend.
            </p>
          </Card>

          <Card>
            <div className="patient-action-card__header">
              <h2>Recent Clinical Activity</h2>
              <LinkButton href={providerRoutes.queue} variant="link">
                View all
              </LinkButton>
            </div>
            <div>
              {providerActivity.map((row) => (
                <div className="provider-activity__row" key={row.id}>
                  <span className="provider-activity__time">{row.time}</span>
                  <div>
                    <strong>{row.title}</strong>
                    <p>{row.meta}</p>
                  </div>
                  <StatusBadge tone={row.tone}>{row.badge}</StatusBadge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="provider-dashboard__column">
          <Card>
            <h2>Quick Actions</h2>
            <div className="provider-quick-actions">
              <a href={providerRoutes.prescriptions}>
                <PrescriptionsIcon />
                New prescription
              </a>
              <a href={providerRoutes.labs}>
                <MyChartIcon />
                Order labs
              </a>
              <a href={providerRoutes.messages}>
                <MessagesIcon />
                Broadcast
              </a>
              <a href={providerRoutes.patients}>
                <PatientsIcon />
                Invite patient
              </a>
              <a aria-disabled="true" className="provider-quick-actions__wide" href={providerRoutes.overview}>
                <CalendarIcon />
                Video visit
                <span className="provider-quick-actions__soon">Coming Soon</span>
              </a>
            </div>
          </Card>

          <Card>
            <div className="patient-action-card__header">
              <h2>Recent Messages</h2>
              <LinkButton href={providerRoutes.messages} variant="link">
                Inbox
              </LinkButton>
            </div>
            <div>
              {providerMessages.map((message) => (
                <div className="provider-message-row" key={message.id}>
                  <span aria-hidden="true" className="provider-message-row__avatar">{message.initials}</span>
                  <div>
                    <strong>{message.name}</strong>
                    <p>{message.preview}</p>
                  </div>
                  <span className="provider-message-row__age">
                    {message.age}
                    {message.unread ? <span aria-label="Unread" className="provider-message-row__dot" /> : null}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2>Roster Health</h2>
            <dl>
              {rosterHealth.rows.map((row) => (
                <div className="roster-health__row" key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="roster-health__callout">
              <strong>{rosterHealth.callout.title}</strong>
              <p>{rosterHealth.callout.body}</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
