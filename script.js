document.addEventListener('DOMContentLoaded', () => {

  const tasks = [
    {
      name: 'Task one',
      isChecked: true,
      id: 0
    },
    {
      name: 'Task two',
      isChecked: false,
      id: 1
    },
    {
      name: 'Task three',
      isChecked: false,
      id: 2
    },
  ]

  const openModalButton = document.getElementById('openModalButton');
  const modal = document.getElementById('modal')
  const overlay = document.getElementById('overlay')
  const buttonCloseModal = document.getElementById('buttonCloseModal')
  const main = document.getElementById('main');
  const mainTasksList = document.getElementById('mainTasks')
  const modalInput = document.getElementById('modalInput')
  const applyButton = document.getElementById('applyButton')
  const searchInput = document.getElementById('searchInput');
  const replacemantModal = document.getElementById('replacemantModal')
  const replacemantModalInput = document.getElementById('replacemantModalInput')
  const replacemantButtonCloseModal = document.getElementById('replacemantButtonCloseModal')
  const replacemantApplyButton = document.getElementById('replacemantApplyButton')
  const emptyBlock = document.getElementById('emptyBlock')
  const filteredSelect = document.getElementById('filteredSelect');

  renderTasks()



  openModalButton.addEventListener('click', () => openModal())

  buttonCloseModal.addEventListener('click', () => closeModal())

  replacemantButtonCloseModal.addEventListener('click', () => closeReplacemantModal())

  applyButton.addEventListener('click', () => addTask())

  replacemantApplyButton.addEventListener('click', () => {
    const id = Number(replacemantApplyButton.getAttribute('data-id'));
    replacemantTaskName(id);
  });

  searchInput.addEventListener('input', () => searchTask());

  filteredSelect.addEventListener('change', () => filterTasks())



  function renderTasks(array = tasks) {

    if (array.length === 0) {
      mainTasksList.innerHTML = '';
      emptyBlock.classList.add('active');
    } else {

      emptyBlock.classList.remove('active');

      mainTasksList.innerHTML = '';


      array.forEach(item => {


        const tasksItem = document.createElement('li');
        tasksItem.classList.add('main__tasks-item');


        const tasksLabel = document.createElement('label');
        tasksLabel.classList.add('main__tasks-label');


        const tasksCheckbox = document.createElement('input')
        tasksCheckbox.setAttribute('type', 'checkbox')
        tasksCheckbox.classList.add('main__tasks-checkbox')
        tasksCheckbox.setAttribute('id', item.id)
        tasksCheckbox.addEventListener('change', (e) => {
          checkedTask(item.id);
          renderTasks();
        })


        const tasksBox = document.createElement('span')
        tasksBox.classList.add('main__tasks-box')

        const tasksItemTitle = document.createElement('span')
        tasksItemTitle.classList.add('main__tasks-item-title')
        tasksItemTitle.textContent = item.name

        const tasksItemAction = document.createElement('div')
        tasksItemAction.classList.add('main__tasks-item-action')

        const tasksItemActionCorrect = document.createElement('span')
        tasksItemActionCorrect.classList.add('main__tasks-item-action-correct')
        tasksItemActionCorrect.innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M12.0091 9.32736L14.4018 6.93468L14.4025 6.93398C14.7324 6.60414 14.8974 6.43916 14.9592 6.24885C15.0136 6.08133 15.0136 5.90088 14.9592 5.73337C14.8973 5.54292 14.7321 5.37769 14.4018 5.04738L12.9506 3.59625C12.6217 3.26735 12.4569 3.10257 12.2669 3.04082C12.0993 2.98639 11.9189 2.98639 11.7514 3.04082C11.5612 3.10261 11.3962 3.26759 11.0669 3.59695L11.0654 3.59837L8.67272 5.99106L2 12.6637V16H5.33636L12.0091 9.32736ZM8.67272 5.99106L12.0091 9.32736"
                    stroke="#CDCDCD" stroke-linecap="round" stroke-linejoin="round" />
                </svg>`
        tasksItemActionCorrect.addEventListener('click', (e) => {
          e.preventDefault();

          openReplacemantModal();

          replacemantModalInput.value = item.name;
          replacemantApplyButton.setAttribute('data-id', item.id);
        });

        const tasksItemActionRemove = document.createElement('span')
        tasksItemActionRemove.classList.add('main__tasks-item-action-remove')
        tasksItemActionRemove.innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.87414 7.61505C3.80712 6.74386 4.49595 6 5.36971 6H12.63C13.5039 6 14.1927 6.74385 14.1257 7.61505L13.6064 14.365C13.5463 15.1465 12.8946 15.75 12.1108 15.75H5.88894C5.10514 15.75 4.45348 15.1465 4.39336 14.365L3.87414 7.61505Z"
                    stroke="#CDCDCD" />
                  <path d="M14.625 3.75H3.375" stroke="#CDCDCD" stroke-linecap="round" />
                  <path
                    d="M7.5 2.25C7.5 1.83579 7.83577 1.5 8.25 1.5H9.75C10.1642 1.5 10.5 1.83579 10.5 2.25V3.75H7.5V2.25Z"
                    stroke="#CDCDCD" />
                  <path d="M10.5 9V12.75" stroke="#CDCDCD" stroke-linecap="round" />
                  <path d="M7.5 9V12.75" stroke="#CDCDCD" stroke-linecap="round" />
                </svg>`
        tasksItemActionRemove.addEventListener('click', (e) => {
          removeTask(item.id);
          renderTasks();
        })



        tasksItemAction.appendChild(tasksItemActionCorrect)
        tasksItemAction.appendChild(tasksItemActionRemove)

        tasksLabel.appendChild(tasksCheckbox)
        tasksLabel.appendChild(tasksBox)
        tasksLabel.appendChild(tasksItemTitle)
        tasksLabel.appendChild(tasksItemAction)
        tasksItem.appendChild(tasksLabel)
        mainTasksList.appendChild(tasksItem)

        if (item.isChecked) {
          tasksCheckbox.checked = true
        }

      })

    }



  }

  function addTask() {
    if (modalInput.value !== '') {
      tasks.push({
        name: modalInput.value,
        isChecked: false,
        id: tasks.length
      })
      closeModal()
      renderTasks()
      modalInput.value = ''
    } else {
      alert('Заполните название')
    }


  }

  function replacemantTaskName(id) {
    if (replacemantModalInput.value !== '') {
      const item = tasks.find(task => task.id === id);

      if (item) {
        item.name = replacemantModalInput.value;
      }

      closeReplacemantModal();
      renderTasks();
    } else {
      alert('Заполните название');
    }
  }

  function openModal() {
    modal.classList.add('active');
    overlay.classList.add('active');
    main.classList.add('active')
  }

  function openReplacemantModal() {
    replacemantModal.classList.add('active');
    overlay.classList.add('active');
    main.classList.add('active')
  }

  function closeModal() {
    modal.classList.remove('active');
    overlay.classList.remove('active');
    main.classList.remove('active');
  }

  function closeReplacemantModal() {
    replacemantModal.classList.remove('active');
    overlay.classList.remove('active');
    main.classList.remove('active');
  }

  function checkedTask(id) {
    const item = tasks.find(task => task.id === id);
    if (item) {
      item.isChecked = !item.isChecked
    }
  }

  function removeTask(id) {
    const item = tasks.findIndex(task => task.id === id)
    tasks.splice(item, 1);
  }


  function searchTask() {
    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredTasks = tasks.filter(task => {
      return task.name.toLowerCase().includes(searchValue);
    });

    renderTasks(filteredTasks);

  }

function filterTasks() {
  const filterValue = filteredSelect.value;
  let newArrTasks = tasks;

  if (filterValue === 'complete') {
    newArrTasks = tasks.filter(task => task.isChecked === true)
  }

  if (filterValue === 'incomplete') {
    newArrTasks = tasks.filter(task => task.isChecked === false)
  }

  renderTasks(newArrTasks)
}


})