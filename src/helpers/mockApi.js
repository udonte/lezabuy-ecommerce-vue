export const mockApi = {
  post(url, payload) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // MOCK USERS
        const users = JSON.parse(localStorage.getItem("mockUsers")) || [
          {
            id: 1,
            first_name: "John",
            last_name: "Doe",
            email: "test@lezabuy.com",
            password: "password123",
          },
        ];

        if (url === "/login") {
          const user = users.find(
            (u) => u.email === payload.email && u.password === payload.password,
          );

          if (!user) {
            reject({
              response: { data: { message: "Invalid credentials" } },
            });
          }

          resolve({
            data: {
              data: {
                token: "mock-jwt-token-123",
                user: {
                  id: user.id,
                  email: user.email,
                  first_name: user.first_name,
                  last_name: user.last_name,
                },
              },
            },
          });
        }

        if (url === "/register") {
          const exists = users.find((u) => u.email === payload.email);
          if (exists) {
            reject({
              response: { data: { message: "Email already exists" } },
            });
          }

          users.push(payload);
          localStorage.setItem("mockUsers", JSON.stringify(users));

          resolve({ data: { message: "Registered successfully" } });
        }

        if (url === "/forgot-password") {
          resolve({ data: { message: "Reset link sent" } });
        }
      }, 1200);
    });
  },
};
