package com.architecture.userservice;

import com.architecture.userservice.entities.Etudiant;
import com.architecture.userservice.entities.EtudiantStatus;
import com.architecture.userservice.entities.Professeur;
import com.architecture.userservice.entities.ProfesseurStatus;
import com.architecture.userservice.repositories.EtudiantRepository;
import com.architecture.userservice.repositories.ProfesseurRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;

import java.util.Date;
import java.util.List;

@SpringBootApplication
@EnableDiscoveryClient
public class UserServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(UserServiceApplication.class, args);
    }

//    @Bean
//    CommandLineRunner commandLineRunner(EtudiantRepository etudiantRepository, ProfesseurRepository professeurRepository ) {
//        return args -> {
//            etudiantRepository.save(Etudiant.builder()
//                    .firstName("Ikram").lastName("Makroum").email("ik@gmail.com")
//                            .password("123456").phone("0789")
//                            .status(EtudiantStatus.ACTIVE).registrationDate(new Date())
//                    .build());
//            etudiantRepository.save(Etudiant.builder()
//                    .firstName("Samia").lastName("Alami").email("sl@gmail.com")
//                    .password("9999").phone("08778")
//                    .status(EtudiantStatus.ACTIVE).registrationDate(new Date())
//                    .build());
//            professeurRepository.save(Professeur.builder()
//                    .firstName("Mohammed").lastName("Benjelloun").email("m.benjelloun@gmail.com")
//                    .password("123456").phone("0612345678")
//                    .specialization("Mathématiques")
//                    .status(ProfesseurStatus.ACTIVE).hireDate(new Date())
//                    .build());
//
//            professeurRepository.save(Professeur.builder()
//                    .firstName("Fatima").lastName("El Kadiri").email("f.elkadiri@gmail.com")
//                    .password("789456").phone("0623456789")
//                    .specialization("Informatique")
//                    .status(ProfesseurStatus.ACTIVE).hireDate(new Date())
//                    .build());
//
//
//            etudiantRepository.findAll().forEach(c->{
//                System.out.println("======================");
//                System.out.println(c.getId());
//                System.out.println(c.getFirstName());
//                System.out.println(c.getLastName());
//                System.out.println(c.getEmail());
//                System.out.println(c.getPassword());
//                System.out.println(c.getPhone());
//                System.out.println(c.getStatus());
//                System.out.println(c.getRegistrationDate());
//                System.out.println("=======================");
//            });
//            professeurRepository.findAll().forEach(c->{
//                System.out.println("======================");
//                System.out.println(c.getId());
//                System.out.println(c.getFirstName());
//                System.out.println(c.getLastName());
//                System.out.println(c.getEmail());
//                System.out.println(c.getPassword());
//                System.out.println(c.getPhone());
//                System.out.println(c.getSpecialization());
//                System.out.println(c.getStatus());
//                System.out.println(c.getHireDate());
//                System.out.println("=======================");
//            });
//        };
//    }
}