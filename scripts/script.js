const faq_items_section = document.querySelector(".faq__items")



let faq_items = [
  ` <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/minus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question">همساز هیوا چیست؟</span>
              <span class="faq-item__answer"
                >همساز هیوا یک پلتفرم تامین مالی جمعی در حوزه املاک و مستغلات
                است، که به منظور فراهم آوردن منابع مالی برای سازندگان املاک و
                پروژه های ساختمانی از طریق سرمایه های خرد مردمی طراحی و توسعه
                داده شده است.</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >سرمایه گذاری در همساز هیوا چگونه انجام می شود؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >محل درآمد همساز هیوا از کجاست؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >همساز هیوا چگونه کار می کند؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question">تامین مالی جمعی چیست؟</span>
            </div>
          </div>
          <!-- Repeat .faq-item for other questions -->
        </div>
`,
  `
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/minus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question">همساز هیوا چیست؟</span>
              <span class="faq-item__answer"
                >2TEST</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >سرمایه گذاری در همساز هیوا چگونه انجام می شود؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >محل درآمد همساز هیوا از کجاست؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >همساز هیوا چگونه کار می کند؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question">تامین مالی جمعی چیست؟</span>
            </div>
          </div>
          <!-- Repeat .faq-item for other questions -->
        </div>
    `,
  `
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/minus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question">همساز هیوا چیست؟</span>
              <span class="faq-item__answer"
                >همساز هیوا یک پلتفرم تامین مالی جمعی در حوزه املاک و مستغلات
                است، که به منظور فراهم آوردن منابع مالی برای سازندگان املاک و
                پروژه های ساختمانی از طریق سرمایه های خرد مردمی طراحی و توسعه
                داده شده است.</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >سرمایه گذاری در همساز هیوا چگونه انجام می شود؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >محل درآمد همساز هیوا از کجاست؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question"
                >همساز هیوا چگونه کار می کند؟</span
              >
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-item__icon flex-center">
              <img src="./media/icons/plus.svg" alt="minus icon" />
            </button>
            <div class="faq-item__content">
              <span class="faq-item__question">تامین مالی جمعی چیست؟</span>
            </div>
          </div>
          <!-- Repeat .faq-item for other questions -->
        </div>
      `
]

// document.querySelectorAll(".faq-category").forEach((category) => {
//   let parser = new DOMParser()


//   category.addEventListener("click", (e) => {
//     // console.log(parser.parseFromString(e.currentTarget, "text/html").)
//     // console.log(e.currentTarget.id)
// console.log(String(e.currentTarget.id).at(-1))
//     faq_items_section.innerHTML = faq_items[Number.parseInt(e.currentTarget.id.at(-1)) -1]
//     // faq_items_section.
//   })
// })


function update_faq_items(id) {
  faq_items_section.innerHTML = faq_items[id - 1]
}
// update_faq_items()
