function welcome(name: string) {
    console.log('Welcome ');

    const user = {
        name: 'Rohit',
    };

    const fname = user.name;

    return name + fname;
}

welcome('Rohit');
