import homeDashboard from './home_dashboard.png';
import medicationSchedule from './medication_schedule.png';
import medicationHistory from './medication_history.png';
import addMedication from './add_medication.png';
import addMedicationDatepicker from './add_medication_datepicker.png';
import careCircleMedications from './care_circle_medications.png';
import careCircleConnections from './care_circle_connections.png';
import careCircleInvitations from './care_circle_invitations.png';
import refillAlerts from './refill_alerts.png';
import notificationsAlerts from './notifications_alerts.png';
import notificationPermission from './notification_permission.png';
import sleepRoutineDetails from './sleep_routine_details.png';
import sleepScheduleCalculator from './sleep_schedule_calculator.png';
import userProfileBiometrics from './user_profile_biometrics.png';
import swasthyaLogoAsset from './swasthya.png';
import iphoneFrameAsset from './iphone_frame.png';

const toSrc = (asset) => (typeof asset === 'string' ? asset : asset?.src || '');

export const swasthyaLogo = toSrc(swasthyaLogoAsset);
export const iphoneFrame = toSrc(iphoneFrameAsset);

export const AppScreenshots = {
  homeDashboard: toSrc(homeDashboard),
  medicationSchedule: toSrc(medicationSchedule),
  medicationHistory: toSrc(medicationHistory),
  addMedication: toSrc(addMedication),
  addMedicationDatepicker: toSrc(addMedicationDatepicker),
  careCircleMedications: toSrc(careCircleMedications),
  careCircleConnections: toSrc(careCircleConnections),
  careCircleInvitations: toSrc(careCircleInvitations),
  refillAlerts: toSrc(refillAlerts),
  notificationsAlerts: toSrc(notificationsAlerts),
  notificationPermission: toSrc(notificationPermission),
  sleepRoutineDetails: toSrc(sleepRoutineDetails),
  sleepScheduleCalculator: toSrc(sleepScheduleCalculator),
  userProfileBiometrics: toSrc(userProfileBiometrics),
  swasthyaLogo,
  iphoneFrame,
};

export default AppScreenshots;
