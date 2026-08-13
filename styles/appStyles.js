import { StyleSheet } from 'react-native';

const COLORS = {
  background: '#F7F8FA',
  card: '#FFFFFF',
  primary: '#5B4FE9',
  primaryLight: '#EDEBFF',
  text: '#1A1A2E',
  subtext: '#6B7280',
  border: '#E5E7EB',
  like: '#EF4444',
  likeLight: '#FEECEC',
};

export const appStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // --- Header ---
  headerContainer: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 12,
    backgroundColor: COLORS.border,
  },
  jobTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 2,
  },
  location: {
    fontSize: 13,
    color: COLORS.subtext,
    marginBottom: 2,
  },
  email: {
    fontSize: 13,
    color: COLORS.subtext,
  },

  // --- Editable profile section ---
  displayContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  bio: {
    fontSize: 15,
    color: COLORS.subtext,
    textAlign: 'center',
    marginBottom: 12,
  },
  editButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  editButtonText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  editContainer: {
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.subtext,
    marginBottom: 4,
    marginTop: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.text,
    backgroundColor: COLORS.background,
  },
  multilineInput: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  editButtonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
    gap: 10,
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  cancelButtonText: {
    color: COLORS.subtext,
    fontWeight: '600',
  },
  saveButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // --- Like / Follow buttons ---
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 20,
  },
  pillButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pillButtonActiveLike: {
    backgroundColor: COLORS.likeLight,
    borderColor: COLORS.like,
  },
  pillButtonActiveFollow: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  pillButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  pillButtonTextActive: {
    color: COLORS.text,
  },

  // --- Stats ---
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 24,
  },
  statBox: {
    width: '50%',
    alignItems: 'center',
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.subtext,
    marginTop: 2,
  },

  // --- Interests ---
  sectionContainer: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  interestRow: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  interestTag: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    alignItems: 'center',
  },
  interestTagSelected: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  interestTagText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.subtext,
  },
  interestTagTextSelected: {
    color: COLORS.primary,
  },
});
