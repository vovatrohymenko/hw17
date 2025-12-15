const BASE_URL = "https://pixabay.com/api/";
const API_KEY = "52764660-94baae28a99aa55237418ece0";

const gallery = document.getElementById("gallery");
const loadMoreBtn = document.getElementById("loadMoreBtn");

let page = 1;
const perPage = 12;

const params = new URLSearchParams({
  key: API_KEY,
  editors_choice: true,
  page: page,
  per_page: perPage,
});

const fetchImages = (url, searchParams) => {
  loadMoreBtn.disabled = true;

  fetch(`${url}?${searchParams}`)
    .then((res) => res.json())
    .then((data) => {
      if (!data.hits || data.hits.length === 0) {
        loadMoreBtn.style.display = "none";
        return;
      }

      const markup = data.hits
        .map(
          (img) => `
            <li class="gallery-item">
              <img src="${img.webformatURL}" alt="${img.tags}">
            </li>
          `
        )
        .join("");

      gallery.insertAdjacentHTML("beforeend", markup);

      page++;
      searchParams.set("page", page);
    })
    .finally(() => {
      loadMoreBtn.disabled = false;
    });
};

loadMoreBtn.addEventListener("click", () => {
  fetchImages(BASE_URL, params);
});

fetchImages(BASE_URL, params);
