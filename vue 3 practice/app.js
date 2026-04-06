const { createApp } = Vue;

createApp({
  data() {
    return {
      title: "Vue 3 Practice",

      // v-model example
      name: "",

      // v-if example
      showMessage: true,

      // tasks list
      newTask: "",
      tasks: [
        { id: 1, text: "Learn Vue basics" },
        { id: 2, text: "Practice directives" }
      ]
    };
  },

  methods: {
    toggle() {
      this.showMessage = !this.showMessage;
    },

    addTask() {
      if (this.newTask === "") return;

      this.tasks.push({
        id: Date.now(),
        text: this.newTask
      });

      this.newTask = "";
    }
  }

}).mount("#app");