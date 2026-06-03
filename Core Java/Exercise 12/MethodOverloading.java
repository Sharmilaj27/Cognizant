public class MethodOverloading {

    // Two integers
    static int add(int a, int b) {

        return a + b;
    }

    // Two doubles
    static double add(double a, double b) {

        return a + b;
    }

    // Three integers
    static int add(int a, int b, int c) {

        return a + b + c;
    }

    public static void main(String[] args) {

        System.out.println(add(10, 20));

        System.out.println(add(5.5, 4.5));

        System.out.println(add(1, 2, 3));
    }
}