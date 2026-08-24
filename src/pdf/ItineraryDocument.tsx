import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import type { Interest, Itinerary, ItineraryDay } from "@/lib/types";

const COLORS = {
  pine: "#0E5E52",
  pineDeep: "#0A453C",
  terracotta: "#E2673A",
  cream: "#FAF6EE",
  sand: "#F0E8D9",
  ink: "#1D2A27",
  inkSoft: "#5C6663",
};

const INTEREST_LABELS: Record<Interest, string> = {
  adventure: "Adventure",
  leisure: "Leisure",
  culture: "Culture",
  attractions: "Attractions",
};

let fontsRegistered = false;

/** Fonts are self-hosted under /public/fonts; registered lazily client-side. */
function registerFonts() {
  if (fontsRegistered || typeof window === "undefined") return;
  const origin = window.location.origin;
  Font.register({
    family: "Inter",
    fonts: [
      { src: `${origin}/fonts/Inter-Regular.ttf`, fontWeight: 400 },
      { src: `${origin}/fonts/Inter-SemiBold.ttf`, fontWeight: 600 },
      { src: `${origin}/fonts/Inter-Bold.ttf`, fontWeight: 700 },
    ],
  });
  Font.register({
    family: "Fraunces",
    fonts: [
      { src: `${origin}/fonts/Fraunces-SemiBold.ttf`, fontWeight: 600 },
      { src: `${origin}/fonts/Fraunces-Bold.ttf`, fontWeight: 700 },
    ],
  });
  fontsRegistered = true;
}

const styles = StyleSheet.create({
  cover: {
    backgroundColor: COLORS.pine,
    color: COLORS.cream,
    padding: 48,
    fontFamily: "Inter",
    display: "flex",
    flexDirection: "column",
  },
  coverBrandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  wordmark: { fontFamily: "Fraunces", fontSize: 22, fontWeight: 700 },
  coverKicker: {
    fontSize: 8,
    letterSpacing: 3,
    textTransform: "uppercase",
    color: "#BFDDD4",
  },
  coverCenter: { flexGrow: 1, justifyContent: "center" },
  coverTitle: {
    fontFamily: "Fraunces",
    fontSize: 44,
    fontWeight: 700,
    lineHeight: 1.1,
  },
  coverTagline: { fontSize: 11, color: "#CFE5DE", marginTop: 10, maxWidth: 340 },
  coverRule: {
    width: 56,
    height: 4,
    backgroundColor: COLORS.terracotta,
    marginTop: 22,
    marginBottom: 22,
    borderRadius: 2,
  },
  coverFactsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  coverFact: {
    borderWidth: 1,
    borderColor: "#3C7D71",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    fontSize: 9,
    color: COLORS.cream,
  },
  coverPrepared: { marginTop: 34 },
  coverPreparedLabel: {
    fontSize: 8,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: "#BFDDD4",
  },
  coverPreparedName: {
    fontFamily: "Fraunces",
    fontSize: 18,
    fontWeight: 600,
    marginTop: 4,
  },
  coverFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 8,
    color: "#9FC6BB",
  },
  page: {
    backgroundColor: COLORS.cream,
    padding: 42,
    paddingBottom: 56,
    fontFamily: "Inter",
    color: COLORS.ink,
  },
  pageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E0D8C8",
  },
  pageHeaderBrand: {
    fontFamily: "Fraunces",
    fontSize: 13,
    fontWeight: 700,
    color: COLORS.pine,
  },
  pageHeaderMeta: { fontSize: 8, color: COLORS.inkSoft },
  sectionTitle: {
    fontFamily: "Fraunces",
    fontSize: 20,
    fontWeight: 700,
    color: COLORS.pineDeep,
    marginBottom: 14,
  },
  dayCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  dayBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.pine,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  dayBadgeText: { color: COLORS.cream, fontSize: 12, fontWeight: 700 },
  dayBody: { flex: 1 },
  dayMetaRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  dayTag: {
    fontSize: 7,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: COLORS.terracotta,
    backgroundColor: "#FBE9DF",
    borderRadius: 8,
    paddingVertical: 2.5,
    paddingHorizontal: 7,
  },
  dayTagMuted: {
    fontSize: 7,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: COLORS.pine,
    backgroundColor: "#E2EEEA",
    borderRadius: 8,
    paddingVertical: 2.5,
    paddingHorizontal: 7,
  },
  dayDate: { fontSize: 8, color: COLORS.inkSoft },
  dayTitle: { fontSize: 11.5, fontWeight: 700, marginTop: 5 },
  dayDescription: {
    fontSize: 9,
    color: COLORS.inkSoft,
    marginTop: 3,
    lineHeight: 1.5,
  },
  costTable: { backgroundColor: "#FFFFFF", borderRadius: 10, padding: 18 },
  costRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EBDF",
  },
  costLabel: { fontSize: 9.5, color: COLORS.inkSoft, maxWidth: 340 },
  costValue: { fontSize: 9.5, fontWeight: 600 },
  costTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
  },
  costTotalLabel: { fontSize: 11, fontWeight: 700 },
  costTotalValue: {
    fontFamily: "Fraunces",
    fontSize: 18,
    fontWeight: 700,
    color: COLORS.terracotta,
  },
  finePrint: { fontSize: 7.5, color: COLORS.inkSoft, marginTop: 10, lineHeight: 1.5 },
  nextSteps: {
    marginTop: 18,
    backgroundColor: COLORS.pine,
    borderRadius: 10,
    padding: 16,
  },
  nextStepsTitle: {
    fontFamily: "Fraunces",
    fontSize: 12,
    fontWeight: 600,
    color: COLORS.cream,
  },
  nextStepsText: { fontSize: 9, color: "#CFE5DE", marginTop: 5, lineHeight: 1.5 },
  pageNumber: {
    position: "absolute",
    bottom: 24,
    left: 42,
    right: 42,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 7.5,
    color: COLORS.inkSoft,
  },
});

const formatINR = (value: number) =>
  `INR ${new Intl.NumberFormat("en-IN").format(value)}`;

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function dayTagLabel(day: ItineraryDay): { label: string; muted: boolean } {
  if (day.kind === "activity" && day.interest) {
    return { label: INTEREST_LABELS[day.interest], muted: false };
  }
  if (day.kind === "rest") return { label: "Rest day", muted: true };
  return { label: day.kind === "arrival" ? "Arrival" : "Departure", muted: true };
}

export function ItineraryDocument({ itinerary }: { itinerary: Itinerary }) {
  registerFonts();

  const { request, cost, days, destination } = itinerary;
  const firstDate = days[0].date;
  const lastDate = days[days.length - 1].date;
  const dateRange =
    firstDate && lastDate
      ? `${formatDate(firstDate)} — ${formatDate(lastDate)}`
      : "Dates flexible";

  const facts = [
    `${itinerary.totalDays} days · ${cost.nights} nights`,
    `${request.travelers} traveler${request.travelers > 1 ? "s" : ""} · ${cost.rooms} room${cost.rooms > 1 ? "s" : ""}`,
    dateRange,
    request.tripType === "group" ? "Group departure" : "Custom trip",
    request.interests.map((i) => INTEREST_LABELS[i]).join(" · "),
  ];

  return (
    <Document
      title={`Deyor itinerary — ${destination.name}`}
      author="Deyor"
    >
      {/* Cover */}
      <Page size="A4" style={styles.cover}>
        <View style={styles.coverBrandRow}>
          <Text style={styles.wordmark}>deyor.</Text>
          <Text style={styles.coverKicker}>Travel Itinerary</Text>
        </View>

        <View style={styles.coverCenter}>
          <Text style={styles.coverKicker}>Your trip to</Text>
          <Text style={styles.coverTitle}>{destination.name}</Text>
          <Text style={styles.coverTagline}>{destination.tagline}</Text>
          <View style={styles.coverRule} />
          <View style={styles.coverFactsRow}>
            {facts.map((fact) => (
              <Text key={fact} style={styles.coverFact}>
                {fact}
              </Text>
            ))}
          </View>
          <View style={styles.coverPrepared}>
            <Text style={styles.coverPreparedLabel}>Prepared for</Text>
            <Text style={styles.coverPreparedName}>{request.contact.name}</Text>
          </View>
        </View>

        <View style={styles.coverFooter}>
          <Text>Community-led experiential travel</Text>
          <Text>
            Generated on{" "}
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </Text>
        </View>
      </Page>

      {/* Day-by-day + cost */}
      <Page size="A4" style={styles.page}>
        <View style={styles.pageHeader} fixed>
          <Text style={styles.pageHeaderBrand}>deyor.</Text>
          <Text style={styles.pageHeaderMeta}>
            {destination.name} · {request.contact.name}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Day by day</Text>
        {days.map((day) => {
          const tag = dayTagLabel(day);
          return (
            <View key={day.day} style={styles.dayCard} wrap={false}>
              <View style={styles.dayBadge}>
                <Text style={styles.dayBadgeText}>{day.day}</Text>
              </View>
              <View style={styles.dayBody}>
                <View style={styles.dayMetaRow}>
                  <Text style={tag.muted ? styles.dayTagMuted : styles.dayTag}>
                    {tag.label}
                  </Text>
                  {day.date && (
                    <Text style={styles.dayDate}>{formatDate(day.date)}</Text>
                  )}
                </View>
                <Text style={styles.dayTitle}>{day.title}</Text>
                <Text style={styles.dayDescription}>{day.description}</Text>
              </View>
            </View>
          );
        })}

        <View wrap={false}>
          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
            Cost estimate
          </Text>
          <View style={styles.costTable}>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>
                Stay — {cost.rooms} room{cost.rooms > 1 ? "s" : ""} ×{" "}
                {formatINR(cost.pricePerNight)}/night × {cost.nights} nights
              </Text>
              <Text style={styles.costValue}>{formatINR(cost.stayTotal)}</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>
                Activities — {cost.activityCount} experiences ×{" "}
                {formatINR(cost.perActivityRate)} × {cost.travelers} travelers
              </Text>
              <Text style={styles.costValue}>
                {formatINR(cost.activitiesTotal)}
              </Text>
            </View>
            <View style={styles.costTotalRow}>
              <Text style={styles.costTotalLabel}>Estimated total</Text>
              <Text style={styles.costTotalValue}>
                {formatINR(cost.grandTotal)}
              </Text>
            </View>
          </View>
          <Text style={styles.finePrint}>
            This is a planning estimate. Final pricing varies with season, room
            category and activity operators. Flights and meals not included.
          </Text>

          <View style={styles.nextSteps}>
            <Text style={styles.nextStepsTitle}>What happens next</Text>
            <Text style={styles.nextStepsText}>
              A Deyor trip expert will call {request.contact.name} on{" "}
              {request.contact.phone} within 24 hours to fine-tune this plan,
              confirm availability and lock in your dates.
            </Text>
          </View>
        </View>

        <View style={styles.pageNumber} fixed>
          <Text>deyor. — {destination.name} itinerary</Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
