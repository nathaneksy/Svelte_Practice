<script lang="ts">
  let email = "";
  let password = "";
  let errorMessage = "";

  function loginHandler(event: SubmitEvent) {
    event.preventDefault();

    errorMessage = "";

    if (!email.includes("@") || !email.includes(".")) {
      errorMessage = "Please enter a valid email address.";
      return;
    }

    if (password.length < 6) {
      errorMessage = "Password must be at least 6 characters long.";
      return;
    }

    console.log("Login button clicked");
  }
</script>

<form on:submit={loginHandler}>
  <label for="email">Email</label>
  <input
    id="email"
    type="email"
    bind:value={email}
  />

  <label for="password">Password</label>
  <input
    id="password"
    type="password"
    bind:value={password}
  />

  <button type="submit">Log In</button>

  {#if errorMessage}
    <p class="error">{errorMessage}</p>
  {/if}
</form>

<style>
  form {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    max-width: 300px;
    margin: 2rem auto;
  }

  input {
    padding: 0.5rem;
    font-size: 1rem;
  }

  button {
    padding: 0.6rem;
    cursor: pointer;
  }

  .error {
    color: red;
    font-size: 0.9rem;
  }
</style>