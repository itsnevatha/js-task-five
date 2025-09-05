let student = [
    {
        name:'"Maha"',
        age:10,
        grade:'"Fifth Grade"'
    },
    {
        name:'"Kavi"',
        age:12,
        grade:'"Seventh Grade"'
    },
      {
        name:'"Narmatha"',
        age:14,
        grade:'"Ninth Grade"'
    },
]

for(let key in student){
    console.log('Student name is:',student[key].name, 'and their grade is', student[key].grade)
}