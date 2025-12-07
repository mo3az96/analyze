const ROOTS = {
  AUTH: "/auth",
  DASHBOARD: "/dashboard",
};
export const paths = {
  home: "/",
  auth: {
    root: ROOTS.AUTH,
    signIn: `${ROOTS.AUTH}/sign-in`,
    resetPassword: `${ROOTS.AUTH}/reset-password`,
    createNewPassword: `${ROOTS.AUTH}/create-new-password`,
  },
  dashboard: {
    root: ROOTS.DASHBOARD,
    products: {
      root: `${ROOTS.DASHBOARD}/products`,
      view: (id: string) => `${ROOTS.DASHBOARD}/products/view/${id}`,
      create: `${ROOTS.DASHBOARD}/products/create`,
    },
    categories: {
      root: `${ROOTS.DASHBOARD}/categories`,
      view: (id: string) => `${ROOTS.DASHBOARD}/categories/view/${id}`,
    },
    users: {
      root: `${ROOTS.DASHBOARD}/users`,
      view: (id: string) => `${ROOTS.DASHBOARD}/users/view/${id}`,
    },
    places: {
      root: `${ROOTS.DASHBOARD}/places`,
      view: (id: string) => `${ROOTS.DASHBOARD}/places/view/${id}`,
    },
    technicalSupport: {
      root: `${ROOTS.DASHBOARD}/technical-support`,
      view: (id: string) => `${ROOTS.DASHBOARD}/technical-support/view/${id}`,
    },
    settings: {
      root: `${ROOTS.DASHBOARD}/settings`,
    },
  },
};
