// The Ride Home, free parent webinar. Change these when there is a new date.
export const RIDE_HOME = {
  starts: '2027-01-05T19:00:00-05:00',
  ends: '2027-01-05T19:45:00-05:00',
  day: 'Tuesday, January 5',
  shortDay: 'Tue, Jan 5',
  time: '7:00 PM ET',
  zoom: 'https://us06web.zoom.us/j/85195101511?pwd=MhPRp6BtUEH7K9hndBExG4SAhow9xk.1',
}

export function rideHomeOpen() {
  return Date.now() < Date.parse(RIDE_HOME.ends)
}
