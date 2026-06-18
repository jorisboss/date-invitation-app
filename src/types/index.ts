export interface DateResponse {
  id: string;
  activity: string;
  selected_date: string;
  selected_time: string;
  created_at: string;
}

export interface FormData {
  activity: string | null;
  date: Date | null;
  time: string | null;
}

export type ScreenType = 'invitation' | 'activity' | 'date-picker' | 'time-picker' | 'summary' | 'success';
