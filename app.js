new Vue({
  el: "#app",
  data() {
    return {
      isOpenedTop: true,
      items: [
        {
          img1: "im (5).jpg",
          img2: "im (6).jpg",
          img3: "im (9).jpg",
          title: "Eminem",
          isOpen: false,
        },
        {
          img1: "im (1).jpg",
          img2: "im (14).jpg",
          img3: "im (15).jpg",
          title: "N.W.A",
          isOpen: false,
        },
        {
          img1: "im (8).jpg",
          img2: "im (7).jpg",
          img3: "im (10).jpg",
          title: "Jcole",
          isOpen: false,
        },
        {
          img1: "im (11).jpg",
          img2: "im (12).jpg",
          img3: "im (13).jpg",
          title: "Nipsey",
          isOpen: false,
        },
        {
          img1: "im (2).jpg",
          img2: "im (3).jpg",
          img3: "im (4).jpg",
          title: "BIG",
          isOpen: false,
        },
      ],
    };
  },
  methods: {
    topOpen() {
      this.isOpenedTop = !this.isOpenedTop;
    },

    open(idx, isOpen) {
      if (this.isOpenedTop) {
        this.items[idx].isOpen = !isOpen;
      }
    },

    reset() {
      this.items.forEach((item) => (item.isOpen = false));
      this.isOpenedTop = false;
    },
  },
});
