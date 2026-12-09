export const routes = {
  user:[['auth','Вход и регистрация'],['profile','Профиль'],['events','Мероприятия'],['history','История активности'],['news','Новости'],['notifications','Уведомления'],['chat','Чат']],
  staff:[['profiles','Поиск профилей'],['person','Карточка профиля']],
  admin:[['access','Управление доступом']]
};
export const labels={user:'Пользователь',staff:'Сотрудник',admin:'Администратор'};
export const starts={user:'auth',staff:'profiles',admin:'access'};
export const privateScreens=new Set(['profile','events','history','news','notifications','chat']);
