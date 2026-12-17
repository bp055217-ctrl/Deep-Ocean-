const form = document.querySelector("#auth-form");
const status = document.querySelector("#auth-status");
const submit = form.querySelector('button[type="submit"]');
const isSignup = location.pathname.endsWith("create-account.html");

function showStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!window.deepOceanSupabase) {
    showStatus("Add your Project URL and publishable key to supabase-config.js first.", true);
    return;
  }

  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value;

  if (isSignup && password !== document.querySelector("#confirm-password").value) {
    showStatus("The two passwords do not match.", true);
    return;
  }

  submit.disabled = true;
  showStatus(isSignup ? "Creating your account…" : "Logging in…");

  try {
    if (isSignup) {
      const name = document.querySelector("#full-name").value.trim();
      if (!name) {
        showStatus("Enter your full name.", true);
        return;
      }

      const { data, error } = await window.deepOceanSupabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      });
      if (error) throw error;

      if (data.session) {
        window.location.assign("index.html");
      } else {
        showStatus("Check your email for a confirmation link, then log in.");
        form.reset();
      }
    } else {
      const { error } = await window.deepOceanSupabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      window.location.assign("index.html");
    }
  } catch (error) {
    showStatus(error.message || "Something went wrong. Please try again.", true);
  } finally {
    submit.disabled = false;
  }
});
