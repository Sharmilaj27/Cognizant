import java.util.concurrent.*;

public class Executor {

    public static void main(String[] args)
            throws Exception {

        ExecutorService service =
                Executors.newFixedThreadPool(3);

        Callable<Integer> task1 = () -> 10;

        Callable<Integer> task2 = () -> 20;

        Future<Integer> result1 =
                service.submit(task1);

        Future<Integer> result2 =
                service.submit(task2);

        System.out.println(
                result1.get()
        );

        System.out.println(
                result2.get()
        );

        service.shutdown();
    }
}