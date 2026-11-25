/** What a panel role can do. A role is a list of these; «مدیر کل» has all of them. */
export const PERMISSIONS = {
  "users.read": "دیدن کاربران",
  "users.export": "خروجی اکسل کاربران",
  "content.edit": "ویرایش محتوا",
  "content.review": "تأیید محتوای تغذیه",
} as const;

export type Permission = keyof typeof PERMISSIONS;
