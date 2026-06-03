import java.util.List;

public class Main {

    public static void main(String[] args) {

        List<Person> people = List.of(new Person("Alice", 21),new Person("Bob", 17),new Person("Charles", 25)
        );
        people.stream().filter(p -> p.age() >= 18).forEach(System.out::println);
    }
}